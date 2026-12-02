import { NextResponse } from "next/server";
import { clientIp, clientProtocols, grantClientAccess, rateLimit, sameOrigin } from "@/lib/server/auth";
import { checkAccessCode } from "@/lib/server/requests";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!(await sameOrigin())) return NextResponse.json({ ok: false, message: "Origem não permitida." }, { status: 403 });
  const ip = await clientIp();
  if (!rateLimit(`track:${ip}`, 10, 15 * 60_000))
    return NextResponse.json({ ok: false, message: "Muitas tentativas. Aguarde 15 minutos." }, { status: 429 });
  const body = (await req.json().catch(() => ({}))) as { protocolo?: string; codigo?: string };
  const protocol = String(body.protocolo ?? "").trim().toUpperCase();
  const code = String(body.codigo ?? "");
  if (!/^TA-\d{4}-[A-Z0-9]{6}$/.test(protocol) || !checkAccessCode(protocol, code)) {
    return NextResponse.json({ ok: false, message: "Protocolo ou código de acesso não conferem. Confira os dois e tente de novo." }, { status: 401 });
  }
  await grantClientAccess([...(await clientProtocols()), protocol]);
  return NextResponse.json({ ok: true, protocol });
}
