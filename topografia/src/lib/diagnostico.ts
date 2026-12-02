/**
 * Diagnóstico Inicial do Terreno — orientative only.
 * It suggests categories worth discussing with the team; it never states that a service is mandatory,
 * replaces a professional analysis or guarantees regularisation.
 */
import type { Answers } from "./forms/types";

export type DiagQuestion = {
  id: string;
  label: string;
  help?: string;
  options: { value: string; label: string }[];
};

export const DIAG_QUESTIONS: DiagQuestion[] = [
  { id: "zona", label: "O terreno é urbano ou rural?", options: [
    { value: "urbana", label: "Urbano" }, { value: "rural", label: "Rural" }, { value: "nao_sei", label: "Não sei" } ] },
  { id: "area_faixa", label: "Qual é a área aproximada?", help: "1 hectare = 10.000 m², mais ou menos um campo e meio de futebol.", options: [
    { value: "ate_1000", label: "Até 1.000 m²" }, { value: "ate_1ha", label: "De 1.000 m² a 1 hectare" },
    { value: "ate_100ha", label: "De 1 a 100 hectares" }, { value: "mais_100ha", label: "Mais de 100 hectares" }, { value: "nao_sei", label: "Não sei" } ] },
  { id: "limites", label: "O terreno tem limites definidos?", options: [
    { value: "sim", label: "Sim, sei onde ficam" }, { value: "duvida", label: "Tenho dúvidas" }, { value: "conflito", label: "Há discordância com vizinhos" }, { value: "nao_sei", label: "Não sei" } ] },
  { id: "documentacao", label: "Existe documentação do imóvel?", options: [
    { value: "matricula", label: "Sim, matrícula registrada" }, { value: "escritura", label: "Só escritura ou contrato" },
    { value: "nenhuma", label: "Não tem documento" }, { value: "nao_sei", label: "Não sei" } ] },
  { id: "objetivo", label: "O que você quer fazer?", options: [
    { value: "construir", label: "Construir" }, { value: "regularizar", label: "Regularizar" }, { value: "dividir", label: "Dividir ou desmembrar" },
    { value: "vender", label: "Vender ou comprar" }, { value: "projeto", label: "Desenvolver um projeto" } ] },
  { id: "levantamento_anterior", label: "Já existe um levantamento anterior?", options: [
    { value: "sim", label: "Sim" }, { value: "nao", label: "Não" }, { value: "nao_sei", label: "Não sei" } ] },
  { id: "relevo_acesso", label: "Há desníveis ou dificuldade de acesso?", options: [
    { value: "plano", label: "Terreno plano e de fácil acesso" }, { value: "desnivel", label: "Tem desníveis" },
    { value: "acesso", label: "Acesso difícil" }, { value: "ambos", label: "Os dois" }, { value: "nao_sei", label: "Não sei" } ] },
];

export type Suggestion = { slug: string; title: string; reasons: string[]; weight: number };

const SERVICE_TITLES: Record<string, string> = {
  topografia: "Levantamento topográfico (planialtimétrico)",
  agrimensura: "Agrimensura e georreferenciamento",
  aerolevantamento: "Aerolevantamento com drones",
  "modelagem-volumes": "Modelagem 3D e cálculo de volumes",
  "nao-sei": "Conversa de orientação com a equipe",
};

export function diagnose(a: Record<string, string>): Suggestion[] {
  const s = new Map<string, Suggestion>();
  const add = (slug: string, weight: number, reason: string) => {
    const cur = s.get(slug) ?? { slug, title: SERVICE_TITLES[slug], reasons: [], weight: 0 };
    cur.weight += weight;
    cur.reasons.push(reason);
    s.set(slug, cur);
  };

  if (a.objetivo === "construir" || a.objetivo === "projeto") {
    if (a.levantamento_anterior !== "sim")
      add("topografia", 3, "Para construir ou projetar sem um levantamento anterior, conhecer os níveis e as medidas reais do terreno costuma ser o primeiro passo.");
    if (a.relevo_acesso === "desnivel" || a.relevo_acesso === "ambos")
      add("topografia", 2, "Desníveis influenciam fundações, drenagem e terraplenagem; o levantamento planialtimétrico representa esses níveis.");
  }
  if (a.objetivo === "regularizar" || a.objetivo === "dividir")
    add("agrimensura", 3, "Regularizar ou dividir um imóvel envolve medidas, limites e documentos, que são o campo da agrimensura.");
  if (a.limites === "duvida" || a.limites === "conflito")
    add("agrimensura", a.limites === "conflito" ? 3 : 2, "Dúvidas ou discordâncias sobre limites pedem a identificação das divisas em campo e a comparação com os documentos.");
  if (a.zona === "rural" && (a.documentacao === "matricula" || a.objetivo === "regularizar" || a.objetivo === "dividir" || a.objetivo === "vender"))
    add("agrimensura", 2, "Em imóveis rurais, alterações na matrícula podem envolver georreferenciamento com certificação no SIGEF, conforme o caso.");
  if (a.documentacao === "nenhuma" || a.documentacao === "escritura")
    add("agrimensura", 1, "A documentação informada pode precisar de apoio técnico para ser regularizada; a equipe avalia o que se aplica.");
  if (a.objetivo === "vender")
    add("topografia", 1, "Confirmar área e medidas reais antes de vender ou comprar evita surpresas na negociação.");
  if (a.area_faixa === "ate_100ha" || a.area_faixa === "mais_100ha")
    add("aerolevantamento", a.area_faixa === "mais_100ha" ? 2 : 1, "Em áreas grandes, o drone pode complementar o levantamento com imagens e modelos da área inteira.");
  if (a.relevo_acesso === "acesso" || a.relevo_acesso === "ambos")
    add("aerolevantamento", 1, "Com acesso difícil, o levantamento aéreo pode reduzir o tempo de caminhada em campo.");
  if (a.objetivo === "projeto" && (a.relevo_acesso === "desnivel" || a.relevo_acesso === "ambos"))
    add("modelagem-volumes", 1, "Projetos em terreno com desnível costumam precisar de estimativa de corte e aterro.");

  const out = [...s.values()].sort((x, y) => y.weight - x.weight);
  if (out.length === 0)
    out.push({ slug: "nao-sei", title: SERVICE_TITLES["nao-sei"], reasons: ["Com as respostas dadas, o melhor caminho é conversar com a equipe para entender a situação."], weight: 0 });
  return out;
}

/** Maps diagnosis answers into the fields of the request form so nothing is asked twice. */
export function diagnosisToAnswers(slug: string, a: Record<string, string>): Answers {
  const out: Answers = {};
  if (a.zona) out.zona = a.zona;
  if (a.area_faixa === "nao_sei") out.area = { value: "", unit: "unknown" };
  if (slug === "topografia") {
    if (a.relevo_acesso === "plano") out.relevo = "plano";
    if (a.relevo_acesso === "desnivel" || a.relevo_acesso === "ambos") out.relevo = "niveis";
    if (a.relevo_acesso === "acesso" || a.relevo_acesso === "ambos") out.acesso_veiculos = "nao";
    if (a.limites === "sim") out.conhece_limites = "sim";
    if (a.limites === "duvida" || a.limites === "conflito") out.conhece_limites = "nao";
    const obj: Record<string, string> = { construir: "construcao", projeto: "engenharia", regularizar: "regularizacao", vender: "compra_venda" };
    if (obj[a.objetivo]) out.objetivo = obj[a.objetivo];
  }
  if (slug === "agrimensura") {
    if (a.limites === "duvida") out.duvidas_limites = "sim";
    if (a.limites === "conflito") { out.duvidas_limites = "sim"; out.conflito_sobreposicao = "sim"; }
    if (a.limites === "sim") out.duvidas_limites = "nao";
    if (a.documentacao === "matricula") out.possui_matricula = "sim";
    if (a.documentacao === "nenhuma") { out.possui_matricula = "nao"; out.situacao_documental = "sem_documento"; }
    if (a.objetivo === "regularizar") out.necessidade = "regularizacao";
    if (a.objetivo === "dividir") out.necessidade = "desmembramento";
  }
  if (slug === "nao-sei") {
    const obj: Record<string, string> = { construir: "construir", regularizar: "regularizar", dividir: "dividir", vender: "vender", projeto: "projeto" };
    if (obj[a.objetivo]) out.objetivo_geral = obj[a.objetivo];
    if (a.limites === "sim") out.limites_definidos = "sim";
    if (a.limites === "duvida" || a.limites === "conflito") out.limites_definidos = "nao";
    if (a.documentacao === "matricula" || a.documentacao === "escritura") out.possui_documentos = "sim";
    if (a.documentacao === "nenhuma") out.possui_documentos = "nao";
  }
  return out;
}

export function diagnosisSummary(a: Record<string, string>): string {
  return DIAG_QUESTIONS.map((q) => {
    const o = q.options.find((x) => x.value === a[q.id]);
    return o ? `• ${q.label} ${o.label}` : null;
  })
    .filter(Boolean)
    .join("\n");
}
