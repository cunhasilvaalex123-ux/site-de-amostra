import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { dashboardCounts, listRequests } from "@/lib/server/requests";
import { emailConfigured } from "@/lib/server/notify";
import { STATUSES } from "@/lib/status";
import { StatusChip } from "@/components/ui/status-chip";

const when = (s: string) => new Date(s.replace(" ", "T") + "Z").toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });

export default function Dashboard() {
  // Every number here is computed from stored data at request time.
  const c = dashboardCounts();
  const latest = listRequests({ page: 1 }).rows.slice(0, 8);
  const tiles = [
    { label: "Total de solicitações", value: c.total, href: "/admin/solicitacoes" },
    { label: "Novas", value: c.novas, href: "/admin/solicitacoes?status=nova" },
    { label: "Em análise", value: c.emAnalise, href: "/admin/solicitacoes?status=em_analise" },
    { label: "Orçamentos enviados", value: c.orcamentosEnviados, href: "/admin/solicitacoes?status=aguardando_aprovacao" },
    { label: "Orçamentos aprovados", value: c.orcamentosAprovados, href: "/admin/solicitacoes?status=aprovado" },
    { label: "Serviços em andamento", value: c.emAndamento, href: "/admin/solicitacoes?status=em_execucao" },
    { label: "Concluídos", value: c.concluidos, href: "/admin/solicitacoes?status=concluido" },
  ];
  const max = Math.max(1, ...STATUSES.map((s) => c.byStatus[s.value] ?? 0));

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-3xl font-semibold">Painel</h1>
      {!emailConfigured() && (
        <p className="mt-4 rounded-md border border-[#e8cf98] bg-[#fdf6e7] px-4 py-3 text-sm">
          Avisos por e-mail não configurados: novas solicitações aparecem aqui, mas ninguém é notificado por e-mail. Configure RESEND_API_KEY, NOTIFY_FROM e TEAM_EMAIL.
        </p>
      )}
      <ul className="mt-8 grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t, i) => (
          <li key={t.label} className={i === 0 ? "bg-ink text-page sm:col-span-2" : "bg-card"}>
            <Link href={t.href} className="block p-5 transition-colors hover:bg-black/[0.03]">
              <p className="measure text-4xl">{t.value}</p>
              <p className={i === 0 ? "mt-2 text-sm text-page/70" : "mt-2 text-sm text-muted"}>{t.label}</p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-10 xl:grid-cols-[1fr_1.2fr]">
        <section aria-labelledby="by-status">
          <h2 id="by-status" className="text-lg font-semibold">Solicitações por status</h2>
          <table className="sr-only">
            <caption>Solicitações por status</caption>
            <tbody>
              {STATUSES.map((s) => <tr key={s.value}><th>{s.label}</th><td>{c.byStatus[s.value] ?? 0}</td></tr>)}
            </tbody>
          </table>
          <ul aria-hidden className="mt-4 space-y-1.5">
            {STATUSES.map((s) => {
              const n = c.byStatus[s.value] ?? 0;
              return (
                <li key={s.value} className="group grid grid-cols-[11.5rem_1fr_2.5rem] items-center gap-3 rounded-sm py-1 text-sm hover:bg-paper" title={`${s.label}: ${n}`}>
                  <span className="truncate text-ink-soft">{s.label}</span>
                  <span className="h-3 rounded-r-[4px] bg-[#3f8a5c] transition-opacity group-hover:opacity-80" style={{ width: n ? `${(n / max) * 100}%` : "2px", opacity: n ? 1 : 0.35 }} />
                  <span className="measure text-right">{n}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="latest">
          <div className="flex items-center justify-between">
            <h2 id="latest" className="text-lg font-semibold">Mais recentes</h2>
            <Link href="/admin/solicitacoes" className="text-sm font-semibold underline-offset-4 hover:underline">Ver todas</Link>
          </div>
          {latest.length === 0 ? (
            <p className="mt-4 rounded-md border border-dashed border-line p-6 text-muted">Nenhuma solicitação ainda. Quando um cliente enviar pelo site, ela aparece aqui.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line rounded-md border border-line bg-card">
              {latest.map((r) => (
                <li key={r.id}>
                  <Link href={`/admin/solicitacoes/${r.id}`} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3 hover:bg-[#fffdf9]">
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{r.client_name}</span>
                      <span className="block text-sm text-muted"><span className="measure">{r.protocol}</span> · {r.category_name} · {when(r.created_at)}</span>
                    </span>
                    <span className="flex items-center gap-3">
                      <StatusChip status={r.status} />
                      <ArrowUpRight className="hidden size-4 sm:block" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
