import { NextResponse } from "next/server";
import { getService } from "@/lib/forms/services";
import { sanitizeAnswers } from "@/lib/forms/engine";
import { clientIp, grantClientAccess, rateLimit, sameOrigin, audit } from "@/lib/server/auth";
import { addDocument, createRequest, findByIdempotency, enabledCategories, getRequestByProtocol, deleteRequest } from "@/lib/server/requests";
import { MAX_FILES, UploadError, validateAndStore, removeRequestFiles } from "@/lib/server/storage";
import { notify } from "@/lib/server/notify";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";

const err = (status: number, message: string, fields?: Record<string, string>) =>
  NextResponse.json({ ok: false, message, fields }, { status });

export async function POST(req: Request) {
  if (!(await sameOrigin())) return err(403, "Origem não permitida.");
  const ip = await clientIp();
  if (!rateLimit(`submit:${ip}`, 20, 10 * 60_000)) return err(429, "Muitas solicitações em pouco tempo. Aguarde alguns minutos e tente de novo.");

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return err(400, "Não foi possível ler o envio. Tente novamente.");
  }

  const slug = String(form.get("categoria") ?? "");
  const def = getService(slug);
  if (!def || !enabledCategories().some((c) => c.slug === slug)) return err(400, "Serviço indisponível.");

  const idem = String(form.get("idempotencyKey") ?? "");
  if (!/^[A-Za-z0-9-]{16,64}$/.test(idem)) return err(400, "Envio inválido. Recarregue a página.");
  const already = findByIdempotency(idem);
  if (already) {
    // Same submission arriving twice (double click, retry): answer with the original protocol, create nothing.
    return NextResponse.json({ ok: true, duplicate: true, protocol: already.protocol });
  }

  if (form.get("consentimento") !== "sim") return err(400, "É preciso concordar com o uso dos dados para enviar.", { consentimento: "Marque para continuar." });

  let raw: unknown;
  try {
    raw = JSON.parse(String(form.get("answers") ?? "{}"));
  } catch {
    return err(400, "Respostas em formato inválido.");
  }
  const { clean, errors } = sanitizeAnswers(def, raw);
  if (Object.keys(errors).length) return err(422, "Algumas respostas precisam de correção.", errors);

  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  const kinds = form.getAll("kinds").map(String);
  if (files.length > MAX_FILES) return err(400, `Envie no máximo ${MAX_FILES} arquivos.`);
  const allowedKinds = new Set(def.documents.map((d) => d.value));

  const source = form.get("origem") === "diagnostico" ? "diagnostico" : "formulario";
  const created = createRequest({ def, answers: clean, idempotencyKey: idem, source });

  try {
    for (let i = 0; i < files.length; i++) {
      const kind = allowedKinds.has(kinds[i]) ? kinds[i] : "outros";
      const stored = await validateAndStore(files[i], created.id);
      addDocument(created.id, kind, stored, "cliente");
    }
  } catch (e) {
    // Nothing half-saved: remove the request and its files, then explain which file failed.
    deleteRequest(created.id);
    await removeRequestFiles(created.id);
    if (e instanceof UploadError) return err(422, e.message, { arquivos: e.message });
    console.error(e);
    return err(500, "Não foi possível salvar os arquivos. Tente novamente.");
  }

  audit({ label: "cliente" }, "criar", "solicitacao", created.protocol, { categoria: slug, arquivos: files.length }, ip);
  await grantClientAccess([created.protocol]);

  const row = getRequestByProtocol(created.protocol)!;
  await notify({
    requestId: created.id,
    audience: "equipe",
    event: "nova_solicitacao",
    to: null,
    subject: `Nova solicitação ${created.protocol} — ${def.name}`,
    body: `Protocolo: ${created.protocol}\nServiço: ${def.name}\nCliente: ${row.client_name}\nMunicípio: ${row.municipality}/${row.state}\nResumo: ${row.summary}\n\nPainel: ${SITE.url}/admin/solicitacoes/${created.id}`,
  });
  await notify({
    requestId: created.id,
    audience: "cliente",
    event: "confirmacao",
    to: row.client_email,
    subject: `Recebemos sua solicitação ${created.protocol}`,
    body: `Olá, ${row.client_name}.\n\nRecebemos sua solicitação de ${def.name}.\nProtocolo: ${created.protocol}\n\nA equipe vai analisar as informações. Para acompanhar, acesse ${SITE.url}/acompanhar com o protocolo e o código de acesso exibido na tela de confirmação.`,
  });

  return NextResponse.json({ ok: true, protocol: created.protocol, code: created.code, createdAt: row.created_at });
}
