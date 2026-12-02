"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/server/db";
import {
  audit, clientIp, createStaffSession, currentStaff, destroyStaffSession, ensureBootstrapAdmin, hashPassword, rateLimit, verifyPassword, type StaffUser,
} from "@/lib/server/auth";
import {
  addDocument, addNote, assign, changeStatus, decideQuote, deleteRequest, getRequestById, requestInformation, resolvePending, saveQuote, sendQuote, updateCategory,
} from "@/lib/server/requests";
import { removeRequestFiles, UploadError, validateAndStore } from "@/lib/server/storage";
import { isStatus } from "@/lib/status";

export type FormState = { ok?: boolean; message?: string; fields?: Record<string, string> };

async function requireStaff(): Promise<StaffUser> {
  const u = await currentStaff();
  if (!u) redirect("/admin/login");
  return u;
}

/* ------------------------------ Auth ------------------------------ */

export async function loginAction(_: FormState, form: FormData): Promise<FormState> {
  ensureBootstrapAdmin();
  const ip = await clientIp();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!rateLimit(`login:${ip}`, 8, 15 * 60_000) || !rateLimit(`login:${email}`, 8, 15 * 60_000)) {
    return { message: "Muitas tentativas. Aguarde 15 minutos." };
  }
  const user = db().prepare("SELECT id, password_hash, name FROM users WHERE email = ? AND active = 1").get(email) as { id: number; password_hash: string; name: string } | undefined;
  const valid = user ? verifyPassword(password, user.password_hash) : (verifyPassword(password, hashPassword("timing-pad")), false);
  if (!user || !valid) {
    audit({ label: email || "desconhecido" }, "login_falhou", "usuario", undefined, undefined, ip);
    return { message: "E-mail ou senha incorretos." };
  }
  await createStaffSession(user.id);
  audit({ userId: user.id, label: user.name }, "login", "usuario", user.id, undefined, ip);
  redirect("/admin");
}

export async function logoutAction() {
  await destroyStaffSession();
  redirect("/admin/login");
}

/* --------------------------- Request actions --------------------------- */

function rid(form: FormData) {
  const id = Number(form.get("requestId"));
  if (!Number.isInteger(id) || !getRequestById(id)) throw new Error("Solicitação não encontrada.");
  return id;
}

const done = (id: number, message: string): FormState => {
  revalidatePath(`/admin/solicitacoes/${id}`);
  revalidatePath("/admin");
  return { ok: true, message };
};

export async function statusAction(_: FormState, form: FormData): Promise<FormState> {
  const u = await requireStaff();
  const id = rid(form);
  const to = String(form.get("status"));
  if (!isStatus(to)) return { message: "Status inválido." };
  await changeStatus(id, to, { userId: u.id, label: u.name }, String(form.get("note") ?? ""));
  audit({ userId: u.id, label: u.name }, "status", "solicitacao", id, { to });
  return done(id, "Status atualizado.");
}

export async function assignAction(_: FormState, form: FormData): Promise<FormState> {
  const u = await requireStaff();
  const id = rid(form);
  const raw = String(form.get("assignee") ?? "");
  const to = raw ? Number(raw) : null;
  if (to !== null && !db().prepare("SELECT 1 FROM users WHERE id = ? AND active = 1").get(to)) return { message: "Usuário inválido." };
  assign(id, to);
  audit({ userId: u.id, label: u.name }, "atribuir", "solicitacao", id, { to });
  return done(id, "Responsável atualizado.");
}

export async function noteAction(_: FormState, form: FormData): Promise<FormState> {
  const u = await requireStaff();
  const id = rid(form);
  const body = String(form.get("body") ?? "").trim();
  if (!body) return { message: "Escreva a observação.", fields: { body: "Escreva a observação." } };
  addNote(id, u.id, body);
  return done(id, "Observação registrada.");
}

export async function pendingAction(_: FormState, form: FormData): Promise<FormState> {
  const u = await requireStaff();
  const id = rid(form);
  const d = String(form.get("description") ?? "").trim();
  if (!d) return { message: "Descreva o que o cliente precisa enviar.", fields: { description: "Obrigatório." } };
  await requestInformation(id, u.id, u.name, d);
  audit({ userId: u.id, label: u.name }, "pedir_informacao", "solicitacao", id);
  return done(id, "Pedido registrado e status alterado para aguardando o cliente.");
}

export async function resolvePendingAction(form: FormData) {
  await requireStaff();
  const id = rid(form);
  resolvePending(id, Number(form.get("pendingId")));
  revalidatePath(`/admin/solicitacoes/${id}`);
}

function parseMoney(s: string): number | null {
  const clean = s.replace(/[R$\s]/g, "").replace(/\./g, "").replace(",", ".");
  const n = Number(clean);
  return Number.isFinite(n) && n > 0 && n < 1e9 ? Math.round(n * 100) : null;
}

export async function quoteAction(_: FormState, form: FormData): Promise<FormState> {
  const u = await requireStaff();
  const id = rid(form);
  const intent = String(form.get("intent") ?? "salvar");
  const quoteId = form.get("quoteId") ? Number(form.get("quoteId")) : undefined;
  const fields: Record<string, string> = {};
  const value = parseMoney(String(form.get("value") ?? ""));
  const included = String(form.get("included") ?? "").trim();
  const validUntil = String(form.get("validUntil") ?? "");
  if (value === null) fields.value = "Informe um valor maior que zero, como 3.500,00.";
  if (!included) fields.included = "Descreva os serviços incluídos.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(validUntil)) fields.validUntil = "Informe a validade.";
  else if (validUntil < new Date().toISOString().slice(0, 10)) fields.validUntil = "A validade não pode estar no passado.";
  if (Object.keys(fields).length) return { message: "Revise os campos do orçamento.", fields };
  try {
    const qid = saveQuote(id, u.id, {
      valueCents: value!,
      included: included.slice(0, 4000),
      excluded: String(form.get("excluded") ?? "").trim().slice(0, 4000),
      validUntil,
      deadline: String(form.get("deadline") ?? "").trim().slice(0, 200),
      paymentTerms: String(form.get("paymentTerms") ?? "").trim().slice(0, 2000),
    }, quoteId);
    const row = getRequestById(id)!;
    if (intent === "enviar") {
      await sendQuote(id, qid, { userId: u.id, label: u.name });
      audit({ userId: u.id, label: u.name }, "enviar_orcamento", "orcamento", qid);
      return done(id, "Orçamento enviado. O cliente já pode ver e aprovar.");
    }
    if (row.status === "nova" || row.status === "em_analise") await changeStatus(id, "orcamento_elaboracao", { userId: u.id, label: u.name }, "Rascunho de orçamento criado");
    audit({ userId: u.id, label: u.name }, "salvar_orcamento", "orcamento", qid);
    return done(id, "Rascunho salvo.");
  } catch (e) {
    return { message: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
}

export async function sendDraftAction(_: FormState, form: FormData): Promise<FormState> {
  const u = await requireStaff();
  const id = rid(form);
  try {
    await sendQuote(id, Number(form.get("quoteId")), { userId: u.id, label: u.name });
  } catch (e) {
    return { message: e instanceof Error ? e.message : "Falha ao enviar." };
  }
  return done(id, "Orçamento enviado.");
}

export async function recordDecisionAction(_: FormState, form: FormData): Promise<FormState> {
  const u = await requireStaff();
  const id = rid(form);
  const decision = form.get("decision") === "aprovado" ? "aprovado" : "recusado";
  try {
    await decideQuote(id, Number(form.get("quoteId")), decision, "equipe", { userId: u.id, label: u.name }, String(form.get("note") ?? ""));
  } catch (e) {
    return { message: e instanceof Error ? e.message : "Falha ao registrar." };
  }
  audit({ userId: u.id, label: u.name }, `registrar_${decision}`, "orcamento", Number(form.get("quoteId")));
  return done(id, decision === "aprovado" ? "Aprovação registrada." : "Recusa registrada.");
}

export async function staffUploadAction(_: FormState, form: FormData): Promise<FormState> {
  const u = await requireStaff();
  const id = rid(form);
  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (!files.length) return { message: "Escolha um arquivo." };
  try {
    for (const f of files) addDocument(id, String(form.get("kind") || "outros"), await validateAndStore(f, id), "equipe");
  } catch (e) {
    return { message: e instanceof UploadError ? e.message : "Falha no envio." };
  }
  audit({ userId: u.id, label: u.name }, "anexar", "solicitacao", id, { arquivos: files.length });
  return done(id, "Arquivo anexado.");
}

export async function deleteRequestAction(form: FormData) {
  const u = await requireStaff();
  if (u.role !== "admin") redirect("/admin");
  const id = rid(form);
  if (String(form.get("confirm")) !== getRequestById(id)!.protocol) redirect(`/admin/solicitacoes/${id}?erro=confirmacao`);
  deleteRequest(id);
  await removeRequestFiles(id);
  audit({ userId: u.id, label: u.name }, "excluir", "solicitacao", id);
  revalidatePath("/admin");
  redirect("/admin/solicitacoes?excluida=1");
}

/* ------------------------------ Catalog ------------------------------ */

export async function categoryAction(_: FormState, form: FormData): Promise<FormState> {
  const u = await requireStaff();
  if (u.role !== "admin") return { message: "Somente administradores." };
  const slug = String(form.get("slug"));
  const name = String(form.get("name") ?? "").trim();
  const short = String(form.get("short") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  if (!name || !short || !description) return { message: "Preencha nome, resumo e descrição." };
  updateCategory(slug, { name: name.slice(0, 120), short: short.slice(0, 200), description: description.slice(0, 1200), enabled: form.get("enabled") === "on" });
  audit({ userId: u.id, label: u.name }, "editar", "servico", slug);
  revalidatePath("/admin/servicos");
  revalidatePath("/");
  return { ok: true, message: "Serviço atualizado." };
}

/* ------------------------------ Users ------------------------------ */

export async function createUserAction(_: FormState, form: FormData): Promise<FormState> {
  const u = await requireStaff();
  if (u.role !== "admin") return { message: "Somente administradores." };
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const name = String(form.get("name") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const role = form.get("role") === "admin" ? "admin" : "staff";
  const fields: Record<string, string> = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = "E-mail inválido.";
  if (!name) fields.name = "Informe o nome.";
  if (password.length < 10) fields.password = "Use pelo menos 10 caracteres.";
  if (Object.keys(fields).length) return { message: "Revise os campos.", fields };
  if (db().prepare("SELECT 1 FROM users WHERE email = ?").get(email)) return { message: "Já existe um usuário com este e-mail.", fields: { email: "Já cadastrado." } };
  db().prepare("INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, ?)").run(email, name, hashPassword(password), role);
  audit({ userId: u.id, label: u.name }, "criar", "usuario", email);
  revalidatePath("/admin/usuarios");
  return { ok: true, message: "Usuário criado." };
}

export async function toggleUserAction(form: FormData) {
  const u = await requireStaff();
  if (u.role !== "admin") return;
  const id = Number(form.get("userId"));
  if (id === u.id) return;
  db().prepare("UPDATE users SET active = 1 - active WHERE id = ?").run(id);
  db().prepare("DELETE FROM sessions WHERE user_id = ?").run(id);
  audit({ userId: u.id, label: u.name }, "alternar_ativo", "usuario", id);
  revalidatePath("/admin/usuarios");
}
