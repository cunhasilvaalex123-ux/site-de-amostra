import fs from "node:fs/promises";
import { db } from "@/lib/server/db";
import { audit, currentStaff, hasClientAccess } from "@/lib/server/auth";
import { storedPath } from "@/lib/server/storage";

export const runtime = "nodejs";

/** Documents are never public: staff, or the client holding access to that protocol. */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const doc = db()
    .prepare("SELECT d.*, r.protocol FROM documents d JOIN requests r ON r.id = d.request_id WHERE d.id = ?")
    .get(Number(id)) as { request_id: number; stored_name: string; original_name: string; mime: string; protocol: string } | undefined;
  if (!doc) return new Response("Não encontrado", { status: 404 });
  const staff = await currentStaff();
  if (!staff && !(await hasClientAccess(doc.protocol))) return new Response("Não autorizado", { status: 403 });
  let data: Buffer;
  try {
    data = await fs.readFile(storedPath(doc.request_id, doc.stored_name));
  } catch {
    return new Response("Arquivo indisponível", { status: 410 });
  }
  if (staff) audit({ userId: staff.id, label: staff.name }, "baixar", "documento", id);
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": doc.mime,
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(doc.original_name)}`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}
