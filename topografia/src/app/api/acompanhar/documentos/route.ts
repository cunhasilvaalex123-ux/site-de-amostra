import { NextResponse } from "next/server";
import { clientIp, hasClientAccess, rateLimit, sameOrigin, audit } from "@/lib/server/auth";
import { addDocument, documentsOf, getRequestByProtocol } from "@/lib/server/requests";
import { MAX_FILES, UploadError, validateAndStore } from "@/lib/server/storage";
import { getService } from "@/lib/forms/services";
import { notify } from "@/lib/server/notify";

export const runtime = "nodejs";

/** Additional documents sent by the client from the tracking area. */
export async function POST(req: Request) {
  if (!(await sameOrigin())) return NextResponse.json({ ok: false, message: "Origem não permitida." }, { status: 403 });
  const ip = await clientIp();
  if (!rateLimit(`upload:${ip}`, 20, 10 * 60_000)) return NextResponse.json({ ok: false, message: "Muitos envios. Aguarde alguns minutos." }, { status: 429 });
  const form = await req.formData();
  const protocol = String(form.get("protocolo") ?? "");
  if (!(await hasClientAccess(protocol))) return NextResponse.json({ ok: false, message: "Sua sessão expirou. Entre novamente com o código de acesso." }, { status: 403 });
  const row = getRequestByProtocol(protocol);
  if (!row) return NextResponse.json({ ok: false, message: "Solicitação não encontrada." }, { status: 404 });
  if (row.status === "cancelado" || row.status === "concluido") return NextResponse.json({ ok: false, message: "Esta solicitação está encerrada." }, { status: 409 });
  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (!files.length) return NextResponse.json({ ok: false, message: "Escolha ao menos um arquivo." }, { status: 400 });
  if (files.length + documentsOf(row.id).length > MAX_FILES * 3) return NextResponse.json({ ok: false, message: "Limite de arquivos desta solicitação atingido." }, { status: 400 });
  const def = getService(row.category_slug);
  const kind = String(form.get("kind") ?? "outros");
  const safeKind = def?.documents.some((d) => d.value === kind) ? kind : "outros";
  try {
    for (const f of files) addDocument(row.id, safeKind, await validateAndStore(f, row.id), "cliente");
  } catch (e) {
    if (e instanceof UploadError) return NextResponse.json({ ok: false, message: e.message }, { status: 422 });
    throw e;
  }
  audit({ label: "cliente" }, "anexar", "solicitacao", protocol, { arquivos: files.length }, ip);
  await notify({ requestId: row.id, audience: "equipe", event: "documento_cliente", to: null, subject: `${protocol}: cliente enviou ${files.length} arquivo(s)`, body: `O cliente anexou ${files.length} arquivo(s) ao protocolo ${protocol}.` });
  return NextResponse.json({ ok: true });
}
