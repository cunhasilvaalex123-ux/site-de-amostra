import Link from "next/link";
import { listRequests, listCategories } from "@/lib/server/requests";
import { STATUSES } from "@/lib/status";
import { StatusChip } from "@/components/ui/status-chip";
import { Input, Select } from "@/components/ui/input";
import { Button, buttonClass } from "@/components/ui/button";
import { AREA_UNITS, type AreaUnitKey } from "@/lib/units";

const when = (s: string) => new Date(s.replace(" ", "T") + "Z").toLocaleDateString("pt-BR");

export default async function Lista({ searchParams }: { searchParams: Promise<{ status?: string; categoria?: string; q?: string; page?: string; excluida?: string }> }) {
  const sp = await searchParams;
  const { rows, total, page, pages } = listRequests({ status: sp.status, category: sp.categoria, q: sp.q?.slice(0, 80), page: Number(sp.page) || 1 });
  const cats = listCategories();
  const qs = (p: number) => new URLSearchParams({ ...(sp.status && { status: sp.status }), ...(sp.categoria && { categoria: sp.categoria }), ...(sp.q && { q: sp.q }), page: String(p) }).toString();

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-3xl font-semibold">Solicitações</h1>
      {sp.excluida && <p role="status" className="mt-3 text-sm font-medium text-ok">Solicitação excluída com os documentos.</p>}
      <form className="mt-6 grid gap-3 rounded-md border border-line bg-card p-4 md:grid-cols-[1fr_14rem_14rem_auto]" role="search">
        <label className="sr-only" htmlFor="q">Buscar</label>
        <Input id="q" name="q" defaultValue={sp.q} placeholder="Protocolo, nome, e-mail ou município" />
        <label className="sr-only" htmlFor="status">Status</label>
        <Select id="status" name="status" defaultValue={sp.status ?? ""}>
          <option value="">Todos os status</option>
          {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </Select>
        <label className="sr-only" htmlFor="categoria">Serviço</label>
        <Select id="categoria" name="categoria" defaultValue={sp.categoria ?? ""}>
          <option value="">Todos os serviços</option>
          {cats.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </Select>
        <Button type="submit">Filtrar</Button>
      </form>

      <p className="mt-6 text-sm text-muted">{total} {total === 1 ? "solicitação" : "solicitações"}</p>
      {rows.length === 0 ? (
        <p className="mt-3 rounded-md border border-dashed border-line p-8 text-muted">Nenhuma solicitação com esses filtros.</p>
      ) : (
        <div className="mt-3 overflow-x-auto rounded-md border border-line bg-card">
          <table className="w-full min-w-[56rem] text-left text-sm">
            <thead className="border-b border-line bg-paper text-ink-soft">
              <tr>
                <th className="px-4 py-3 font-semibold">Protocolo</th>
                <th className="px-4 py-3 font-semibold">Cliente</th>
                <th className="px-4 py-3 font-semibold">Serviço</th>
                <th className="px-4 py-3 font-semibold">Localização</th>
                <th className="px-4 py-3 font-semibold">Área</th>
                <th className="px-4 py-3 font-semibold">Envio</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Responsável</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((r) => (
                <tr key={r.id} className="hover:bg-[#fffdf9]">
                  <td className="px-4 py-3"><Link href={`/admin/solicitacoes/${r.id}`} className="measure font-medium underline-offset-4 hover:underline">{r.protocol}</Link></td>
                  <td className="px-4 py-3"><span className="block font-medium">{r.client_name}</span><span className="text-muted">{r.client_phone}</span></td>
                  <td className="px-4 py-3">{r.category_name}</td>
                  <td className="px-4 py-3">{r.municipality}/{r.state}</td>
                  <td className="measure px-4 py-3">{r.area_unit && r.area_unit !== "unknown" ? `${r.area_value} ${AREA_UNITS[r.area_unit as AreaUnitKey]?.label ?? ""}` : "—"}</td>
                  <td className="px-4 py-3">{when(r.created_at)}</td>
                  <td className="px-4 py-3"><StatusChip status={r.status} /></td>
                  <td className="px-4 py-3">{r.assignee_name ?? <span className="text-muted">—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 && (
        <nav aria-label="Páginas" className="mt-6 flex items-center gap-3">
          {page > 1 && <Link className={buttonClass("outline", "sm")} href={`?${qs(page - 1)}`}>Anterior</Link>}
          <span className="text-sm text-muted">Página {page} de {pages}</span>
          {page < pages && <Link className={buttonClass("outline", "sm")} href={`?${qs(page + 1)}`}>Próxima</Link>}
        </nav>
      )}
    </div>
  );
}
