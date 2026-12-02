import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService } from "@/lib/forms/services";
import { enabledCategories } from "@/lib/server/requests";
import { RequestWizard } from "@/components/forms/request-wizard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ servico: string }> }): Promise<Metadata> {
  const { servico } = await params;
  const cat = enabledCategories().find((c) => c.slug === servico);
  return { title: cat ? `Solicitar ${cat.name.toLowerCase()}` : "Serviço não encontrado" };
}

export default async function ServicoPage({ params }: { params: Promise<{ servico: string }> }) {
  const { servico } = await params;
  const cat = enabledCategories().find((c) => c.slug === servico);
  if (!cat || !getService(servico)) notFound();
  return (
    <>
      <div className="border-b border-line bg-paper">
        <div className="wrap py-10 sm:py-14">
          <p className="text-sm text-muted">Solicitação de orçamento</p>
          <h1 className="display mt-2 text-[clamp(2.1rem,5vw,3.8rem)]">{cat.name}</h1>
          <p className="mt-4 max-w-[62ch] leading-relaxed text-ink-soft">{cat.description}</p>
        </div>
      </div>
      <div className="wrap py-12">
        <RequestWizard slug={cat.slug} title={cat.name} />
      </div>
    </>
  );
}
