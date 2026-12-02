import Link from "next/link";
import { ArrowUpRight, ClipboardCheck, MessageCircle, Search } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { SITE, whatsappLink, WHATSAPP_MESSAGES } from "@/lib/site";
import { AreaConverter } from "@/components/tools/area-converter";
import { TerrainBand } from "./terrain-band";

/* ------------------------------ Aplicações ------------------------------ */

const APPLICATIONS = [
  {
    title: "Loteamentos e condomínios",
    text: "Planialtimétrico da gleba, divisão de lotes, quadras e vias sobre os níveis reais.",
    image: "/frames/frame-0049.webp",
  },
  {
    title: "Obras e terraplenagem",
    text: "Locação, conferência de níveis e medição de corte e aterro durante a execução.",
    image: "/images/stills/obra.webp",
  },
  {
    title: "Imóveis rurais",
    text: "Limites, confrontações e georreferenciamento para regularizar, dividir ou vender.",
    image: "/images/stills/marco.webp",
  },
  {
    title: "Projetos de arquitetura e engenharia",
    text: "A base topográfica em DWG e o modelo do terreno para quem vai projetar.",
    image: "/images/stills/modelo.webp",
  },
];

export function Applications() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-paper">
      <div className="wrap flex min-h-[100svh] flex-col justify-center py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="projects-title" className="display text-[clamp(2.3rem,4.6vw,4.4rem)] lg:col-span-7">
            Onde o levantamento entra no projeto
          </h2>
          <p className="max-w-[44ch] text-[1.05rem] leading-relaxed text-muted lg:col-span-5">
            Medir antes evita refazer depois. Estes são os momentos em que um levantamento bem feito muda o resultado.
          </p>
        </div>
        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {APPLICATIONS.map((a) => (
            <li key={a.title} className="group">
              <div className="overflow-hidden rounded-[2px] bg-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-[var(--ease-field)] group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-snug">{a.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------- Áreas de atuação --------------------------- */

const AREAS = [
  { title: "Área urbana", items: ["Lotes e terrenos para construção", "Desmembramento e unificação", "Levantamento cadastral"] },
  { title: "Área rural", items: ["Georreferenciamento e SIGEF", "Limites e confrontações", "Divisão de propriedades"] },
  { title: "Obras e indústria", items: ["Locação e nivelamento", "Volumes de pilhas e terraplenagem", "As built"] },
];

export function Areas() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-terrain text-page">
      <TerrainBand />
      <div className="wrap relative grid min-h-[100svh] content-center gap-14 py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="about-title" className="display text-[clamp(2.3rem,4.6vw,4.4rem)]">
            Áreas de atuação
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {AREAS.map((a) => (
              <div key={a.title}>
                <h3 className="border-b border-terrain-line pb-3 text-lg font-semibold">{a.title}</h3>
                <ul className="mt-4 space-y-2.5 text-[0.95rem] text-page/75">
                  {a.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 lg:self-end">
          <div className="rounded-[4px] border border-terrain-line bg-terrain-2/90 p-8 backdrop-blur-[2px]">
            <h3 className="text-2xl font-semibold leading-tight">Não sabe qual serviço pedir?</h3>
            <p className="mt-3 leading-relaxed text-page/75">
              O Diagnóstico Inicial do Terreno faz sete perguntas simples e mostra quais serviços vale conversar com a equipe. Depois, as respostas viram uma solicitação sem digitar de novo.
            </p>
            <Link href="/diagnostico" className={buttonClass("stake", "lg", "mt-7 w-full sm:w-auto")}>
              Fazer o diagnóstico <ArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Ferramentas ------------------------------ */

export function ToolsStrip() {
  return (
    <section id="ferramentas" aria-labelledby="tools-title" className="bg-page">
      <div className="wrap grid min-h-[100svh] content-center gap-12 py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="tools-title" className="display text-[clamp(2.3rem,4.6vw,4.4rem)]">
            Conversor de áreas
          </h2>
          <p className="mt-6 max-w-[42ch] text-[1.05rem] leading-relaxed text-muted">
            Escritura em hectares, projeto em metros quadrados? Converta aqui. Na página de ferramentas há também conversor de medidas, área de retângulo e estimativa preliminar de volume.
          </p>
          <Link href="/ferramentas" className={buttonClass("outline", "md", "mt-8")}>
            Abrir todas as ferramentas <ArrowUpRight />
          </Link>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <AreaConverter />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Como funciona ------------------------------ */

const STEPS = [
  { title: "Você descreve o terreno", text: "Escolhe o serviço, responde o checklist e anexa os documentos que tiver." },
  { title: "Recebe um protocolo", text: "Com ele e um código de acesso, acompanha cada etapa pela internet." },
  { title: "A equipe analisa", text: "Confere as informações, pede o que faltar e prepara a proposta." },
  { title: "Você aprova a proposta", text: "Vê valor, escopo, validade e condições, e aprova ou recusa pelo site." },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" aria-labelledby="how-title" className="bg-paper">
      <div className="wrap flex min-h-[100svh] flex-col justify-center py-24">
        <h2 id="how-title" className="display max-w-[18ch] text-[clamp(2.3rem,4.6vw,4.4rem)]">
          Como funciona o orçamento
        </h2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex flex-col bg-card p-7">
              <span className="measure text-sm text-stake-deep">Passo {i + 1}</span>
              <h3 className="mt-6 text-xl font-semibold leading-snug">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/solicitar" className={buttonClass("primary", "lg")}>
            <ClipboardCheck /> Solicitar orçamento
          </Link>
          <Link href="/acompanhar" className={buttonClass("outline", "lg")}>
            <Search /> Acompanhar solicitação
          </Link>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Contato --------------------------------- */

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink text-page">
      <div className="wrap grid min-h-[100svh] content-center gap-12 py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="contact-title" className="display text-[clamp(2.6rem,6vw,5.6rem)]">
            Fale com a equipe técnica
          </h2>
          <p className="mt-6 max-w-[46ch] text-[1.05rem] leading-relaxed text-page/70">
            Para um orçamento, o checklist do site organiza tudo de uma vez. Para uma dúvida rápida, chame a equipe no WhatsApp.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-5 lg:justify-end">
          <Link href="/solicitar" className={buttonClass("stake", "lg", "justify-between")}>
            Solicitar orçamento <ArrowUpRight />
          </Link>
          <a href={whatsappLink(WHATSAPP_MESSAGES.general)} target="_blank" rel="noreferrer" className={buttonClass("light", "lg", "justify-between")}>
            <span className="inline-flex items-center gap-2">
              <MessageCircle /> WhatsApp {SITE.whatsapp.display}
            </span>
            <ArrowUpRight />
          </a>
          <Link href="/acompanhar" className={buttonClass("outline", "lg", "justify-between border-page/30 text-page hover:border-page hover:bg-page/10")}>
            Acompanhar solicitação <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
