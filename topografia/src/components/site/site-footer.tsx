import Link from "next/link";
import { SITE, whatsappLink, WHATSAPP_MESSAGES } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-terrain-line bg-terrain text-page/80">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="display text-2xl text-page">
            TOPOGRAFIA<span className="text-stake">.</span>
          </p>
          <p className="mt-3 max-w-[32ch] text-sm leading-relaxed">Topografia, agrimensura, georreferenciamento e aerolevantamento.</p>
        </div>
        <nav aria-label="Serviços">
          <p className="text-sm font-semibold text-page">Serviços</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-page" href="/solicitar/topografia">Levantamento topográfico</Link></li>
            <li><Link className="hover:text-page" href="/solicitar/agrimensura">Agrimensura e georreferenciamento</Link></li>
            <li><Link className="hover:text-page" href="/solicitar/aerolevantamento">Aerolevantamento com drones</Link></li>
            <li><Link className="hover:text-page" href="/solicitar">Todos os serviços</Link></li>
          </ul>
        </nav>
        <nav aria-label="Atendimento">
          <p className="text-sm font-semibold text-page">Atendimento</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-page" href="/diagnostico">Diagnóstico do terreno</Link></li>
            <li><Link className="hover:text-page" href="/acompanhar">Acompanhar solicitação</Link></li>
            <li><Link className="hover:text-page" href="/ferramentas">Ferramentas</Link></li>
            <li><Link className="hover:text-page" href="/privacidade">Privacidade e dados</Link></li>
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold text-page">Contato</p>
          <a href={whatsappLink(WHATSAPP_MESSAGES.general)} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm hover:text-page">
            WhatsApp {SITE.whatsapp.display}
          </a>
          <p className="mt-6 text-sm">
            <Link href="/admin" className="hover:text-page">Área da equipe</Link>
          </p>
        </div>
      </div>
      <div className="wrap border-t border-terrain-line py-6 text-xs text-page/55">
        © {new Date().getFullYear()} {SITE.name}. Site de demonstração.
      </div>
    </footer>
  );
}
