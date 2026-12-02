import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clientProtocols } from "@/lib/server/auth";
import { getRequestByProtocol } from "@/lib/server/requests";
import { StatusChip } from "@/components/ui/status-chip";
import { PageIntro } from "../page-intro";
import { AccessForm } from "./access-form";

export const metadata: Metadata = { title: "Acompanhar solicitação", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AcompanharPage({ searchParams }: { searchParams: Promise<{ protocolo?: string }> }) {
  const { protocolo } = await searchParams;
  const mine = (await clientProtocols()).map((p) => getRequestByProtocol(p)).filter((r) => !!r);
  return (
    <>
      <PageIntro title="Acompanhar solicitação">Use o protocolo e o código de acesso recebidos no envio. Por segurança, o código não é enviado por e-mail.</PageIntro>
      <div className="wrap grid gap-14 py-14 lg:grid-cols-2">
        <div className="max-w-md">
          <AccessForm initialProtocol={protocolo?.toUpperCase().slice(0, 20)} />
        </div>
        {mine.length > 0 && (
          <section aria-labelledby="recentes">
            <h2 id="recentes" className="text-xl font-semibold">Acessadas neste navegador</h2>
            <ul className="mt-4 divide-y divide-line rounded-md border border-line bg-card">
              {mine.map((r) => (
                <li key={r.protocol}>
                  <Link href={`/acompanhar/${r.protocol}`} className="flex flex-wrap items-center gap-3 px-5 py-4 hover:bg-[#fffdf9]">
                    <span className="measure">{r.protocol}</span>
                    <span className="text-muted">{r.category_name}</span>
                    <span className="ml-auto flex items-center gap-3">
                      <StatusChip status={r.status} audience="cliente" />
                      <ArrowUpRight className="size-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
