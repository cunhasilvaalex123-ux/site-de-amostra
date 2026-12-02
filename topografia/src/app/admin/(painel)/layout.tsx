import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, ListChecks, LogOut, Settings2, Users } from "lucide-react";
import { currentStaff } from "@/lib/server/auth";
import { logoutAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false } };

export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  // Server-side guard: every admin page is rendered only for a valid staff session.
  const user = await currentStaff();
  if (!user) redirect("/admin/login");
  const nav = [
    { href: "/admin", label: "Painel", icon: LayoutDashboard },
    { href: "/admin/solicitacoes", label: "Solicitações", icon: ListChecks },
    ...(user.role === "admin"
      ? [
          { href: "/admin/servicos", label: "Serviços", icon: Settings2 },
          { href: "/admin/usuarios", label: "Equipe", icon: Users },
        ]
      : []),
  ];
  return (
    <div className="min-h-svh bg-page lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="border-b border-terrain-line bg-terrain text-page lg:sticky lg:top-0 lg:h-svh lg:border-b-0">
        <div className="flex items-center justify-between gap-4 px-5 py-4 lg:block lg:py-6">
          <Link href="/" className="display text-xl">TOPOGRAFIA<span className="text-stake">.</span></Link>
          <p className="text-sm text-page/60 lg:mt-1">Área da equipe</p>
        </div>
        <nav aria-label="Painel" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-3">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="flex min-h-11 shrink-0 items-center gap-3 rounded-md px-3 text-[0.95rem] text-page/80 hover:bg-terrain-2 hover:text-page">
              <n.icon className="size-4" /> {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden px-5 pt-6 lg:absolute lg:bottom-6 lg:block">
          <p className="text-sm font-medium">{user.name}</p>
          <p className="text-xs text-page/60">{user.email}</p>
          <form action={logoutAction}>
            <button className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm text-page/80 hover:text-page">
              <LogOut className="size-4" /> Sair
            </button>
          </form>
        </div>
        <form action={logoutAction} className="px-5 pb-3 lg:hidden">
          <button className="inline-flex min-h-10 items-center gap-2 text-sm text-page/80">
            <LogOut className="size-4" /> Sair ({user.name})
          </button>
        </form>
      </aside>
      <main id="conteudo" className="min-w-0 px-4 py-8 sm:px-8 lg:px-10">{children}</main>
    </div>
  );
}
