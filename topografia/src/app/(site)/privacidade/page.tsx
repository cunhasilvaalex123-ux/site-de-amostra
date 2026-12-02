import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { PageIntro } from "../page-intro";

export const metadata: Metadata = { title: "Privacidade e dados", description: "Como tratamos os dados e documentos enviados pelo site (LGPD)." };

const SECTIONS = [
  {
    t: "Quais dados coletamos",
    p: [
      "Nome, telefone, e-mail e, somente quando você decide informar, CPF ou CNPJ.",
      "Informações sobre o terreno ou imóvel que você responde nos checklists.",
      "Documentos e arquivos que você escolhe anexar.",
    ],
  },
  {
    t: "Para que usamos",
    p: [
      "Analisar tecnicamente a sua solicitação e preparar um orçamento.",
      "Entrar em contato pelo meio que você escolheu e informar mudanças no andamento.",
      "Não vendemos nem compartilhamos seus dados para publicidade.",
    ],
  },
  {
    t: "Quem acessa",
    p: [
      "Somente a equipe autorizada, com login individual, acessa solicitações e documentos. Cada acesso a documento fica registrado.",
      "Você acessa a sua solicitação com o protocolo e o código de acesso. Ninguém vê solicitações de outras pessoas.",
    ],
  },
  {
    t: "Segurança dos arquivos",
    p: [
      "Os documentos ficam fora da área pública do site e só são entregues a quem tem permissão.",
      "Aceitamos PDF, imagens e arquivos técnicos (DWG, DXF, KML, KMZ) de até 15 MB, verificados no servidor antes de serem guardados.",
    ],
  },
  {
    t: "Por quanto tempo guardamos",
    p: [
      "Pelo tempo necessário para o atendimento e para obrigações legais e técnicas. O prazo de retenção é definido pela empresa e aplicado pela equipe no painel.",
    ],
  },
  {
    t: "Seus direitos",
    p: [
      "Você pode pedir acesso, correção ou exclusão dos seus dados. A exclusão de uma solicitação remove também os documentos anexados a ela.",
      `Para isso, fale com a equipe pelo WhatsApp ${SITE.whatsapp.display} informando o protocolo.`,
    ],
  },
];

export default function PrivacidadePage() {
  return (
    <>
      <PageIntro title="Privacidade e dados">Como tratamos as informações e os documentos enviados pelo site, de acordo com a LGPD.</PageIntro>
      <div className="wrap max-w-3xl space-y-10 py-14">
        {SECTIONS.map((s) => (
          <section key={s.t}>
            <h2 className="text-2xl font-semibold">{s.t}</h2>
            <ul className="mt-3 space-y-2 leading-relaxed text-ink-soft">
              {s.p.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
