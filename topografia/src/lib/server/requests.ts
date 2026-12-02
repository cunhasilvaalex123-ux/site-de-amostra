import "server-only";
import crypto from "node:crypto";
import { db, tx } from "./db";
import { accessCode, normaliseCode, sha256 } from "./auth";
import { areaInM2, buildChecklist, displayValue, allSteps, isVisible } from "../forms/engine";
import type { AreaAnswer, Answers, ServiceDef } from "../forms/types";
import { getService } from "../forms/services";
import { isStatus, statusClientLabel, statusLabel, type Status } from "../status";
import { notify } from "./notify";
import { SITE } from "../site";

/* ------------------------------- Types ------------------------------- */

export type RequestRow = {
  id: number;
  protocol: string;
  client_id: number;
  category_slug: string;
  status: Status;
  answers_json: string;
  summary: string;
  municipality: string;
  state: string;
  zone: string | null;
  area_value: string | null;
  area_unit: string | null;
  area_m2: number | null;
  desired_deadline: string | null;
  contact_pref: string | null;
  notes: string | null;
  source: string;
  assignee_id: number | null;
  consent_at: string;
  created_at: string;
  updated_at: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  client_document: string | null;
  category_name: string;
  assignee_name: string | null;
};

export type DocumentRow = { id: number; request_id: number; kind: string; original_name: string; stored_name: string; mime: string; size: number; uploaded_by: string; created_at: string };
export type QuoteRow = {
  id: number; request_id: number; value_cents: number; included: string; excluded: string; valid_until: string;
  estimated_deadline: string | null; payment_terms: string; status: "rascunho" | "enviado" | "aprovado" | "recusado";
  sent_at: string | null; decided_at: string | null; decided_by: string | null; decision_note: string | null; created_at: string; updated_at: string;
};
export type HistoryRow = { id: number; from_status: string | null; to_status: string; actor: string; note: string | null; created_at: string; user_name: string | null };
export type PendingRow = { id: number; description: string; resolved_at: string | null; created_at: string };
export type NoteRow = { id: number; body: string; created_at: string; user_name: string | null };

const BASE_SELECT = `
  SELECT r.*, c.name AS client_name, c.email AS client_email, c.phone AS client_phone, c.document AS client_document,
         sc.name AS category_name, u.name AS assignee_name
  FROM requests r
  JOIN clients c ON c.id = r.client_id
  JOIN service_categories sc ON sc.slug = r.category_slug
  LEFT JOIN users u ON u.id = r.assignee_id`;

/* ------------------------------ Protocol ------------------------------ */

function newProtocol(): string {
  const year = new Date().getFullYear();
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  for (;;) {
    const bytes = crypto.randomBytes(6);
    let code = "";
    for (const b of bytes) code += alphabet[b % alphabet.length];
    const p = `TA-${year}-${code}`;
    const exists = db().prepare("SELECT 1 FROM requests WHERE protocol = ?").get(p);
    if (!exists) return p;
  }
}

/* ------------------------------ Creation ------------------------------ */

export type NewRequest = {
  def: ServiceDef;
  answers: Answers;
  idempotencyKey: string;
  source: "formulario" | "diagnostico";
};

export function findByIdempotency(key: string): { protocol: string } | undefined {
  return db().prepare("SELECT protocol FROM requests WHERE idempotency_key = ?").get(key) as { protocol: string } | undefined;
}

export function createRequest(input: NewRequest): { id: number; protocol: string; code: string } {
  const { def, answers: a } = input;
  const s = (k: string) => (typeof a[k] === "string" ? (a[k] as string).trim() : "");
  const area = a.area as AreaAnswer | undefined;
  const code = accessCode();
  return tx(() => {
    const d = db();
    const client = d
      .prepare("INSERT INTO clients (name, email, phone, document) VALUES (?, ?, ?, ?)")
      .run(s("nome"), s("email").toLowerCase(), s("telefone"), s("documento").replace(/\D/g, "") || null);
    const protocol = newProtocol();
    const now = new Date().toISOString();
    const r = d
      .prepare(
        `INSERT INTO requests (protocol, client_id, category_slug, status, answers_json, summary, municipality, state, zone,
          area_value, area_unit, area_m2, desired_deadline, contact_pref, notes, source, access_code_hash, idempotency_key, consent_at)
         VALUES (?, ?, ?, 'nova', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        protocol,
        Number(client.lastInsertRowid),
        def.slug,
        JSON.stringify(a),
        def.summary(a).slice(0, 240),
        s("municipio"),
        s("uf"),
        s("zona") || null,
        area?.unit === "unknown" ? null : area?.value ?? null,
        area?.unit ?? null,
        areaInM2(a),
        s("prazo_desejado") || null,
        s("contato_preferido") || null,
        s("observacoes") || null,
        input.source,
        sha256(normaliseCode(code)),
        input.idempotencyKey,
        now,
      );
    const id = Number(r.lastInsertRowid);
    d.prepare("INSERT INTO status_history (request_id, from_status, to_status, actor, note) VALUES (?, NULL, 'nova', 'cliente', 'Solicitação enviada pelo site')").run(id);
    return { id, protocol, code };
  });
}

export function addDocument(requestId: number, kind: string, f: { originalName: string; storedName: string; mime: string; size: number }, by: "cliente" | "equipe") {
  db()
    .prepare("INSERT INTO documents (request_id, kind, original_name, stored_name, mime, size, uploaded_by) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run(requestId, kind, f.originalName, f.storedName, f.mime, f.size, by);
}

/* ------------------------------ Reading ------------------------------ */

export function getRequestByProtocol(protocol: string): RequestRow | undefined {
  return db().prepare(`${BASE_SELECT} WHERE r.protocol = ?`).get(protocol) as RequestRow | undefined;
}

export function getRequestById(id: number): RequestRow | undefined {
  return db().prepare(`${BASE_SELECT} WHERE r.id = ?`).get(id) as RequestRow | undefined;
}

export function checkAccessCode(protocol: string, code: string): boolean {
  const row = db().prepare("SELECT access_code_hash FROM requests WHERE protocol = ?").get(protocol) as { access_code_hash: string } | undefined;
  if (!row) {
    sha256(code); // keep timing similar for unknown protocols
    return false;
  }
  const a = Buffer.from(row.access_code_hash);
  const b = Buffer.from(sha256(normaliseCode(code)));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export type ListFilters = { status?: string; category?: string; q?: string; page?: number };

export function listRequests(f: ListFilters) {
  const where: string[] = [];
  const params: (string | number)[] = [];
  if (f.status && isStatus(f.status)) { where.push("r.status = ?"); params.push(f.status); }
  if (f.category) { where.push("r.category_slug = ?"); params.push(f.category); }
  if (f.q) {
    where.push("(r.protocol LIKE ? OR c.name LIKE ? OR c.email LIKE ? OR r.municipality LIKE ?)");
    const like = `%${f.q.replace(/[%_]/g, "")}%`;
    params.push(like, like, like, like);
  }
  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const per = 25;
  const page = Math.max(1, f.page ?? 1);
  const rows = db().prepare(`${BASE_SELECT} ${clause} ORDER BY r.created_at DESC LIMIT ? OFFSET ?`).all(...params, per, (page - 1) * per) as RequestRow[];
  const total = (db().prepare(`SELECT COUNT(*) AS n FROM requests r JOIN clients c ON c.id = r.client_id ${clause}`).get(...params) as { n: number }).n;
  return { rows, total, page, pages: Math.max(1, Math.ceil(total / per)) };
}

export function dashboardCounts() {
  const rows = db().prepare("SELECT status, COUNT(*) AS n FROM requests GROUP BY status").all() as { status: string; n: number }[];
  const by = Object.fromEntries(rows.map((r) => [r.status, r.n])) as Record<string, number>;
  const total = rows.reduce((s, r) => s + r.n, 0);
  const quotes = db().prepare("SELECT status, COUNT(*) AS n FROM quotes GROUP BY status").all() as { status: string; n: number }[];
  const q = Object.fromEntries(quotes.map((r) => [r.status, r.n])) as Record<string, number>;
  return {
    total,
    novas: by.nova ?? 0,
    emAnalise: (by.em_analise ?? 0) + (by.aguardando_cliente ?? 0) + (by.orcamento_elaboracao ?? 0),
    orcamentosEnviados: q.enviado ?? 0,
    orcamentosAprovados: q.aprovado ?? 0,
    emAndamento: (by.aprovado ?? 0) + (by.em_execucao ?? 0),
    concluidos: by.concluido ?? 0,
    byStatus: by,
  };
}

export const documentsOf = (id: number) => db().prepare("SELECT * FROM documents WHERE request_id = ? ORDER BY created_at").all(id) as DocumentRow[];
export const quotesOf = (id: number) => db().prepare("SELECT * FROM quotes WHERE request_id = ? ORDER BY created_at DESC").all(id) as QuoteRow[];
export const pendingOf = (id: number) => db().prepare("SELECT * FROM pending_items WHERE request_id = ? ORDER BY created_at").all(id) as PendingRow[];
export const historyOf = (id: number) =>
  db().prepare("SELECT h.*, u.name AS user_name FROM status_history h LEFT JOIN users u ON u.id = h.user_id WHERE request_id = ? ORDER BY h.created_at, h.id").all(id) as HistoryRow[];
export const notesOf = (id: number) =>
  db().prepare("SELECT n.*, u.name AS user_name FROM internal_notes n LEFT JOIN users u ON u.id = n.user_id WHERE request_id = ? ORDER BY n.created_at DESC").all(id) as NoteRow[];
export const notificationsOf = (id: number) =>
  db().prepare("SELECT * FROM notifications WHERE request_id = ? ORDER BY created_at DESC").all(id) as {
    id: number; audience: string; event: string; recipient: string | null; subject: string; status: string; error: string | null; created_at: string;
  }[];

/** Answers grouped by step, with labels, for display (admin and client). */
export function presentAnswers(row: RequestRow) {
  const def = getService(row.category_slug);
  const answers = JSON.parse(row.answers_json) as Answers;
  if (!def) return { def: undefined, answers, groups: [] as { title: string; items: { label: string; value: string }[] }[] };
  const groups = allSteps(def)
    .filter((s) => s.fields.length)
    .map((s) => ({
      title: s.title,
      items: s.fields.filter((f) => isVisible(f, answers)).map((f) => ({ label: f.label, value: displayValue(f, answers[f.id]) || "—" })),
    }));
  return { def, answers, groups };
}

export function checklistOf(row: RequestRow) {
  const def = getService(row.category_slug);
  if (!def) return null;
  const kinds = documentsOf(row.id).map((d) => d.kind);
  return buildChecklist(def, JSON.parse(row.answers_json) as Answers, kinds);
}

/* ------------------------------ Mutations ------------------------------ */

function trackUrl(protocol: string) {
  return `${SITE.url}/acompanhar?protocolo=${encodeURIComponent(protocol)}`;
}

export async function changeStatus(id: number, to: Status, actor: { userId: number | null; label: string }, note?: string) {
  const row = getRequestById(id);
  if (!row) throw new Error("not found");
  if (row.status === to) return;
  tx(() => {
    db().prepare("UPDATE requests SET status = ?, updated_at = datetime('now') WHERE id = ?").run(to, id);
    db()
      .prepare("INSERT INTO status_history (request_id, from_status, to_status, user_id, actor, note) VALUES (?, ?, ?, ?, ?, ?)")
      .run(id, row.status, to, actor.userId, actor.label, note?.trim() || null);
  });
  await notify({
    requestId: id,
    audience: "cliente",
    event: "status",
    to: row.client_email,
    subject: `Protocolo ${row.protocol}: ${statusClientLabel(to)}`,
    body: `Olá, ${row.client_name}.\n\nSua solicitação ${row.protocol} foi atualizada para: ${statusClientLabel(to)}.\n\nAcompanhe em ${trackUrl(row.protocol)} usando o código de acesso que você recebeu no envio.`,
  });
}

export function assign(id: number, userId: number | null) {
  db().prepare("UPDATE requests SET assignee_id = ?, updated_at = datetime('now') WHERE id = ?").run(userId, id);
}

export function addNote(id: number, userId: number, body: string) {
  db().prepare("INSERT INTO internal_notes (request_id, user_id, body) VALUES (?, ?, ?)").run(id, userId, body.trim().slice(0, 4000));
}

export async function requestInformation(id: number, userId: number, userName: string, description: string) {
  const row = getRequestById(id);
  if (!row) throw new Error("not found");
  db().prepare("INSERT INTO pending_items (request_id, description, created_by) VALUES (?, ?, ?)").run(id, description.trim().slice(0, 1000), userId);
  if (row.status !== "aguardando_cliente") {
    await changeStatus(id, "aguardando_cliente", { userId, label: userName }, `Informação solicitada: ${description.trim().slice(0, 200)}`);
  } else {
    await notify({
      requestId: id, audience: "cliente", event: "pendencia", to: row.client_email,
      subject: `Protocolo ${row.protocol}: precisamos de uma informação`,
      body: `Olá, ${row.client_name}.\n\nA equipe pediu: ${description}\n\nEnvie pela área de acompanhamento: ${trackUrl(row.protocol)}`,
    });
  }
}

export function resolvePending(requestId: number, pendingId: number) {
  db().prepare("UPDATE pending_items SET resolved_at = datetime('now') WHERE id = ? AND request_id = ?").run(pendingId, requestId);
}

export type QuoteInput = { valueCents: number; included: string; excluded: string; validUntil: string; deadline: string; paymentTerms: string };

export function saveQuote(requestId: number, userId: number, q: QuoteInput, quoteId?: number): number {
  if (quoteId) {
    const cur = db().prepare("SELECT status FROM quotes WHERE id = ? AND request_id = ?").get(quoteId, requestId) as { status: string } | undefined;
    if (!cur) throw new Error("not found");
    if (cur.status !== "rascunho") throw new Error("Só é possível editar orçamentos em rascunho.");
    db()
      .prepare("UPDATE quotes SET value_cents = ?, included = ?, excluded = ?, valid_until = ?, estimated_deadline = ?, payment_terms = ?, updated_at = datetime('now') WHERE id = ?")
      .run(q.valueCents, q.included, q.excluded, q.validUntil, q.deadline || null, q.paymentTerms, quoteId);
    return quoteId;
  }
  const r = db()
    .prepare("INSERT INTO quotes (request_id, value_cents, included, excluded, valid_until, estimated_deadline, payment_terms, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .run(requestId, q.valueCents, q.included, q.excluded, q.validUntil, q.deadline || null, q.paymentTerms, userId);
  return Number(r.lastInsertRowid);
}

export async function sendQuote(requestId: number, quoteId: number, actor: { userId: number; label: string }) {
  const row = getRequestById(requestId);
  const q = db().prepare("SELECT * FROM quotes WHERE id = ? AND request_id = ?").get(quoteId, requestId) as QuoteRow | undefined;
  if (!row || !q) throw new Error("not found");
  if (q.status !== "rascunho") throw new Error("Este orçamento já foi enviado.");
  db().prepare("UPDATE quotes SET status = 'enviado', sent_at = datetime('now'), updated_at = datetime('now') WHERE id = ?").run(quoteId);
  await changeStatus(requestId, "aguardando_aprovacao", actor, "Orçamento enviado ao cliente");
  await notify({
    requestId, audience: "cliente", event: "orcamento", to: row.client_email,
    subject: `Protocolo ${row.protocol}: orçamento disponível`,
    body: `Olá, ${row.client_name}.\n\nO orçamento da sua solicitação está disponível para consulta e aprovação em ${trackUrl(row.protocol)}.`,
  });
}

/** A decision is always an explicit action (client button or staff record), never a side effect of viewing. */
export async function decideQuote(requestId: number, quoteId: number, decision: "aprovado" | "recusado", by: "cliente" | "equipe", actor: { userId: number | null; label: string }, note?: string) {
  const q = db().prepare("SELECT * FROM quotes WHERE id = ? AND request_id = ?").get(quoteId, requestId) as QuoteRow | undefined;
  if (!q) throw new Error("not found");
  if (q.status !== "enviado") throw new Error("Este orçamento não está aguardando decisão.");
  if (by === "cliente" && q.valid_until < new Date().toISOString().slice(0, 10)) throw new Error("A validade desta proposta terminou. Fale com a equipe para uma nova proposta.");
  db()
    .prepare("UPDATE quotes SET status = ?, decided_at = datetime('now'), decided_by = ?, decision_note = ?, updated_at = datetime('now') WHERE id = ?")
    .run(decision, by, note?.trim().slice(0, 1000) || null, quoteId);
  if (decision === "aprovado") await changeStatus(requestId, "aprovado", actor, `Orçamento aprovado (${by})`);
  const row = getRequestById(requestId)!;
  await notify({
    requestId, audience: "equipe", event: "decisao_orcamento", to: null,
    subject: `Protocolo ${row.protocol}: orçamento ${decision}`,
    body: `O orçamento #${quoteId} do protocolo ${row.protocol} foi ${decision} (${by}).${note ? `\nObservação: ${note}` : ""}`,
  });
}

export function deleteRequest(id: number) {
  db().prepare("DELETE FROM requests WHERE id = ?").run(id);
}

/* ------------------------------ Categories ------------------------------ */

export type CategoryRow = { slug: string; name: string; short: string; description: string; enabled: number; sort: number };
export const listCategories = () => db().prepare("SELECT * FROM service_categories ORDER BY sort").all() as CategoryRow[];
export const enabledCategories = () => listCategories().filter((c) => c.enabled && getService(c.slug));
export function updateCategory(slug: string, data: { name: string; short: string; description: string; enabled: boolean }) {
  db()
    .prepare("UPDATE service_categories SET name = ?, short = ?, description = ?, enabled = ?, updated_at = datetime('now') WHERE slug = ?")
    .run(data.name, data.short, data.description, data.enabled ? 1 : 0, slug);
}

export const staffList = () => db().prepare("SELECT id, name, email, role, active FROM users ORDER BY name").all() as { id: number; name: string; email: string; role: string; active: number }[];

export { statusLabel };
