/*
 * End-to-end check of the real flows against a running server.
 *   BASE_URL=http://localhost:3000 ADMIN_EMAIL=... ADMIN_PASSWORD=... node tests/e2e.cjs
 * Uses the Playwright that is installed globally (NODE_PATH=$(npm root -g)).
 */
const { chromium } = require("playwright");
const fs = require("fs");
const os = require("os");
const path = require("path");

const BASE = process.env.BASE_URL || "http://localhost:3000";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error("Defina ADMIN_EMAIL e ADMIN_PASSWORD (as mesmas do servidor) para rodar os testes.");
  process.exit(2);
}
const results = [];
const seen = (loc, t = 8000) => loc.first().waitFor({ state: "visible", timeout: t }).then(() => true, () => false);
const ok = (name, cond, detail = "") => {
  results.push({ name, pass: !!cond, detail });
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + detail : ""}`);
};

// tiny valid fixtures
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "topo-e2e-"));
const pdf = path.join(dir, "matricula.pdf");
fs.writeFileSync(pdf, "%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n");
const png = path.join(dir, "foto.png");
fs.writeFileSync(png, Buffer.from("89504E470D0A1A0A0000000D49484452000000010000000108060000001F15C4890000000D4944415478DA63F8FFFF3F0005FE02FEA7D6A3A20000000049454E44AE426082", "hex"));
const fakePdf = path.join(dir, "falso.pdf");
fs.writeFileSync(fakePdf, "isto nao e um pdf");

async function choose(page, fieldId, label) {
  await page.locator(`[data-field="${fieldId}"] label`).filter({ hasText: new RegExp(`^\\s*${label}`) }).first().click();
}
async function next(page) {
  await page.getByRole("button", { name: /Continuar|Revisar respostas/ }).click();
  await page.waitForTimeout(250);
}
async function fillContact(page, name) {
  await page.fill("#f-nome", name);
  await page.fill("#f-telefone", "(33) 99999-1234");
  await page.fill("#f-email", "cliente.teste@exemplo.com.br");
  await next(page);
}
async function fillLocation(page, zona) {
  await page.fill("#f-municipio", "Governador Valadares");
  await page.selectOption("#f-uf", "MG");
  await page.fill("#f-endereco", "Estrada da Serra, km 4");
  await choose(page, "zona", zona);
  await page.fill("#f-area", "2,5");
  await page.locator('[data-field="area"] select').selectOption("ha");
  await next(page);
}
async function closing(page) {
  await choose(page, "prazo_desejado", "Nos próximos 30 dias");
  await choose(page, "contato_preferido", "WhatsApp");
  await page.check("#consent");
  await next(page);
}
async function submitAndRead(page) {
  await page.getByRole("button", { name: "Enviar solicitação" }).click();
  await page.getByRole("heading", { name: "Solicitação enviada" }).waitFor({ timeout: 15000 });
  const protocol = (await page.locator("dd.measure").first().textContent()).trim();
  const code = (await page.locator("dd span.measure").first().textContent()).trim();
  return { protocol, code };
}

(async () => {
  const browser = await chromium.launch();
  const consoleErrors = [];
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => consoleErrors.push(e.message));
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));

  /* ---------- 1. Topografia with documents ---------- */
  await page.goto(`${BASE}/solicitar/topografia`);
  // validation: try to continue empty
  await next(page);
  ok("Topografia: campos obrigatórios bloqueiam o avanço", await page.locator("#f-nome-err").isVisible());
  await fillContact(page, "Cliente Topografia");
  await fillLocation(page, "Urbana");
  await choose(page, "tipo_terreno", "Lote urbano");
  await choose(page, "relevo", "Inclinado");
  await choose(page, "vegetacao", "Mato baixo ou grama");
  for (const [f, v] of [["construcoes", "Não"], ["acesso_veiculos", "Sim"], ["cercado", "Sim"], ["conhece_limites", "Não sei"], ["obstaculos", "Sim"]]) await choose(page, f, v);
  ok("Topografia: pergunta condicional aparece (dificuldades)", await page.locator("#f-obstaculos_desc").isVisible());
  await page.fill("#f-obstaculos_desc", "Barranco no fundo do lote");
  await page.fill("#f-frente", "12");
  await next(page);
  await choose(page, "tipo_levantamento", "Levantamento planialtimétrico");
  await choose(page, "objetivo", "Construção de imóvel");
  await next(page);
  // documents
  await page.selectOption("#doc-kind", "matricula");
  await page.setInputFiles("#doc-file", [pdf]);
  await page.selectOption("#doc-kind", "fotos");
  await page.setInputFiles("#doc-file", [png]);
  ok("Topografia: dois anexos listados", (await page.locator("ul li", { hasText: /matricula\.pdf|foto\.png/ }).count()) === 2);
  await next(page);
  await closing(page);
  ok("Revisão mostra checklist de pendências", await page.getByText("Informações que ajudam a análise").isVisible());
  ok("Revisão mostra área com unidade", await page.getByText("2,5 ha").first().isVisible());
  const topo = await submitAndRead(page);
  ok("Topografia: protocolo gerado", /^TA-\d{4}-[A-Z0-9]{6}$/.test(topo.protocol), topo.protocol);
  ok("Topografia: código de acesso exibido", /^[A-Z0-9]{5}-[A-Z0-9]{5}$/.test(topo.code), topo.code);
  const wa = await page.getByRole("link", { name: /Avisar pelo WhatsApp/ }).getAttribute("href");
  const waText = decodeURIComponent(new URL(wa).searchParams.get("text") || "");
  ok("WhatsApp: número central e mensagem com protocolo", wa.startsWith("https://wa.me/5533999165464?text=") && waText.includes(topo.protocol) && waText.includes("Governador Valadares"), waText.split("\n").slice(0, 3).join(" | "));
  ok("WhatsApp: mensagem sem documentos ou e-mail", !/matricula\.pdf|cliente\.teste@/.test(waText));

  /* ---------- 2. Agrimensura (rural, conditional documents) ---------- */
  await page.goto(`${BASE}/solicitar/agrimensura`);
  await fillContact(page, "Cliente Agrimensura");
  await fillLocation(page, "Rural");
  await page.fill("#f-proprietario", "Maria Proprietária");
  await choose(page, "situacao_documental", "Sei que tem pendências");
  await next(page);
  await choose(page, "necessidade", "Georreferenciamento de imóvel rural");
  ok("Agrimensura: pergunta complementar da necessidade", await page.locator('[data-field="exigencia_cartorio"]').isVisible());
  await choose(page, "exigencia_cartorio", "Sim");
  await next(page);
  await choose(page, "possui_matricula", "Sim");
  ok("Agrimensura: 'matrícula atualizada' só aparece com matrícula", await page.locator('[data-field="matricula_atualizada"]').isVisible());
  ok("Agrimensura: CAR/CCIR aparecem para imóvel rural", (await page.locator('[data-field="possui_car"]').isVisible()) && (await page.locator('[data-field="possui_ccir"]').isVisible()));
  await choose(page, "matricula_atualizada", "Não");
  await choose(page, "ja_georreferenciado", "Não");
  ok("Agrimensura: SIGEF escondido quando não georreferenciado", !(await page.locator('[data-field="certificado_sigef"]').isVisible()));
  await next(page);
  await choose(page, "duvidas_limites", "Sim");
  await choose(page, "confrontantes_conhecidos", "Sim");
  await choose(page, "conflito_sobreposicao", "Não");
  await choose(page, "marcos_fisicos", "Não sei");
  await page.fill("#f-descricao_limites", "Cerca antiga não bate com a escritura");
  await next(page);
  await next(page); // no documents
  await closing(page);
  const agri = await submitAndRead(page);
  ok("Agrimensura: protocolo gerado", /^TA-/.test(agri.protocol), agri.protocol);

  /* ---------- 3. Diagnóstico → solicitação ---------- */
  await page.goto(`${BASE}/diagnostico`);
  for (const opt of ["Rural", "De 1 a 100 hectares", "Tenho dúvidas", "Sim, matrícula registrada", "Regularizar", "Não", "Tem desníveis"]) {
    await page.getByRole("button", { name: opt, exact: true }).click();
  }
  ok("Diagnóstico: sugere agrimensura primeiro", (await page.locator("ol > li h3").first().textContent()).includes("Agrimensura"));
  ok("Diagnóstico: aviso orientativo", await page.getByText(/não dizem que um serviço é obrigatório/).isVisible());
  await page.getByRole("button", { name: /Transformar em solicitação/ }).first().click();
  await page.waitForURL(/solicitar\/agrimensura\?origem=diagnostico/);
  ok("Diagnóstico: aviso de respostas trazidas", await seen(page.getByText("Trouxemos as respostas do diagnóstico")));
  await fillContact(page, "Cliente Diagnóstico");
  ok("Diagnóstico: zona rural pré-preenchida", await page.locator('[data-field="zona"] input[type=radio]').nth(1).isChecked());

  /* ---------- 4. Server-side protections ---------- */
  const api = ctx.request;
  const bad = await api.post(`${BASE}/api/solicitacoes`, { multipart: { categoria: "topografia", idempotencyKey: "a".repeat(20) + Date.now(), consentimento: "sim", answers: JSON.stringify({ nome: "X" }) } });
  ok("API: valida no servidor (422 sem campos obrigatórios)", bad.status() === 422);
  const noConsent = await api.post(`${BASE}/api/solicitacoes`, { multipart: { categoria: "topografia", idempotencyKey: "b".repeat(20) + Date.now(), answers: "{}" } });
  ok("API: exige consentimento", noConsent.status() === 400);
  const fullAnswers = {
    nome: "Duplicado", telefone: "33999991234", email: "dup@exemplo.com.br", municipio: "Ipatinga", uf: "MG", zona: "urbana", area: { value: "300", unit: "m2" },
    tipo_terreno: "lote", relevo: "plano", vegetacao: "nenhuma", construcoes: "nao", acesso_veiculos: "sim", cercado: "sim", conhece_limites: "sim", obstaculos: "nao",
    tipo_levantamento: "planimetrico", objetivo: "construcao", prazo_desejado: "30_dias", contato_preferido: "email",
  };
  const key = "dup-" + Date.now() + "-xxxxxxxxxx";
  const r1 = await (await api.post(`${BASE}/api/solicitacoes`, { multipart: { categoria: "topografia", idempotencyKey: key, consentimento: "sim", answers: JSON.stringify(fullAnswers) } })).json();
  const r2 = await (await api.post(`${BASE}/api/solicitacoes`, { multipart: { categoria: "topografia", idempotencyKey: key, consentimento: "sim", answers: JSON.stringify(fullAnswers) } })).json();
  ok("API: envio duplicado não cria segunda solicitação", r1.ok && r2.duplicate && r1.protocol === r2.protocol, r1.protocol);
  const fake = await api.post(`${BASE}/api/solicitacoes`, {
    multipart: { categoria: "topografia", idempotencyKey: "fake-" + Date.now() + "-xxxxxxxx", consentimento: "sim", answers: JSON.stringify(fullAnswers), files: { name: "falso.pdf", mimeType: "application/pdf", buffer: fs.readFileSync(fakePdf) }, kinds: "matricula" },
  });
  ok("API: rejeita arquivo com conteúdo falso", fake.status() === 422, (await fake.json()).message);
  const cross = await api.post(`${BASE}/api/solicitacoes`, { headers: { Origin: "https://site-malicioso.example" }, multipart: { categoria: "topografia" } });
  ok("API: bloqueia origem externa", cross.status() === 403);

  /* ---------- 5. Client access isolation ---------- */
  const stranger = await browser.newContext();
  const sp = await stranger.newPage();
  await sp.goto(`${BASE}/acompanhar/${topo.protocol}`);
  ok("Cliente sem código é redirecionado", sp.url().includes("/acompanhar?protocolo="));
  const doc = await stranger.request.get(`${BASE}/api/documentos/1`);
  ok("Documento negado sem acesso", doc.status() === 403);
  await sp.fill("#protocolo", topo.protocol);
  await sp.fill("#codigo", "AAAAA-AAAAA");
  await sp.getByRole("button", { name: "Ver minha solicitação" }).click();
  ok("Código errado é recusado", await seen(sp.getByText(/não conferem/)));
  await sp.fill("#codigo", topo.code);
  await sp.getByRole("button", { name: "Ver minha solicitação" }).click();
  await sp.waitForURL(new RegExp(`/acompanhar/${topo.protocol}$`));
  ok("Cliente entra com protocolo + código", await sp.getByRole("heading", { name: topo.protocol }).isVisible());
  ok("Cliente vê seus documentos", (await sp.locator("text=matricula.pdf").count()) > 0);
  await sp.goto(`${BASE}/acompanhar/${agri.protocol}`);
  ok("Cliente não vê protocolo de outra pessoa", sp.url().includes("/acompanhar?protocolo="));
  await sp.goto(`${BASE}/acompanhar/${topo.protocol}`);
  await sp.setInputFiles("#more-files", [png]);
  ok("Cliente envia documento adicional", await seen(sp.getByText(/arquivo\(s\) enviado/)));

  /* ---------- 6. Admin ---------- */
  const adm = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const ap = await adm.newPage();
  ap.on("pageerror", (e) => consoleErrors.push("admin: " + e.message));
  await ap.goto(`${BASE}/admin`);
  ok("Admin sem login vai para /admin/login", ap.url().endsWith("/admin/login"));
  await ap.fill("#email", ADMIN_EMAIL);
  await ap.fill("#password", "senha-errada-123");
  await ap.getByRole("button", { name: "Entrar" }).click();
  ok("Login com senha errada recusado", await seen(ap.getByText("E-mail ou senha incorretos.")));
  await ap.fill("#password", ADMIN_PASSWORD);
  await ap.getByRole("button", { name: "Entrar" }).click();
  await ap.waitForURL(`${BASE}/admin`);
  const total = Number((await ap.locator("ul li p.measure").first().textContent()).trim());
  ok("Dashboard calcula total a partir do banco", total >= 3, `total=${total}`);
  await ap.goto(`${BASE}/admin/solicitacoes?q=${topo.protocol}`);
  await ap.getByRole("link", { name: topo.protocol }).click();
  await ap.waitForURL(/admin\/solicitacoes\/\d+/);
  ok("Admin vê pontos de atenção", await ap.getByText("Pontos de atenção").isVisible());
  const dl = await ap.request.get(await ap.locator('a[href^="/api/documentos/"]').first().getAttribute("href").then((h) => BASE + h));
  ok("Admin baixa documento", dl.status() === 200 && (dl.headers()["content-disposition"] || "").includes("attachment"));
  await ap.selectOption("#st", "em_analise");
  await ap.getByRole("button", { name: "Atualizar status" }).click();
  ok("Admin atualiza status", await seen(ap.getByText("Status atualizado.")));
  await ap.fill("#pd", "Enviar certidão de matrícula atualizada");
  await ap.getByRole("button", { name: "Pedir ao cliente" }).click();
  ok("Admin pede informação ao cliente", await seen(ap.getByText(/Pedido registrado/)));
  await ap.fill("#note", "Cliente prefere visita pela manhã");
  await ap.getByRole("button", { name: "Registrar observação" }).click();
  ok("Admin registra observação interna", await seen(ap.getByText("Observação registrada.")));
  await ap.fill("#qv-n", "3.500,00");
  await ap.fill("#qi-n", "Levantamento planialtimétrico do lote\nPlanta em DWG e PDF");
  await ap.fill("#qc-n", "50% na aprovação, 50% na entrega");
  await ap.getByRole("button", { name: "Salvar e enviar ao cliente" }).click();
  ok("Admin cria e envia orçamento", await seen(ap.locator("#orc ~ div article").filter({ hasText: "Enviado" })));
  await ap.reload();
  ok("Histórico registra mudanças", (await ap.locator("#hi ~ div li").count()) >= 3);

  /* ---------- 7. Client sees pending item and approves the quote ---------- */
  await sp.reload();
  ok("Cliente vê pedido de informação", await sp.getByText("Enviar certidão de matrícula atualizada").isVisible());
  ok("Cliente vê orçamento (R$ 3.500,00)", await sp.getByText(/R\$\s?3\.500,00/).isVisible());
  ok("Observação interna não aparece ao cliente", !(await sp.getByText("Cliente prefere visita pela manhã").isVisible()));
  await sp.getByRole("button", { name: "Aprovar proposta" }).click();
  ok("Cliente aprova a proposta explicitamente", await seen(sp.getByText(/Aprovada em/)));
  await ap.reload();
  ok("Admin vê status aprovado", (await ap.locator("h1 + p + *, .text-base").filter({ hasText: "Aprovado" }).count()) > 0 || (await ap.getByText("Aprovado", { exact: true }).count()) > 0);

  /* ---------- 8. Logout ---------- */
  await ap.getByRole("button", { name: /Sair/ }).first().click();
  await ap.waitForURL(/admin\/login/);
  await ap.goto(`${BASE}/admin/solicitacoes`);
  ok("Após sair, painel exige login", ap.url().endsWith("/admin/login"));

  ok("Sem erros de JavaScript nas páginas", consoleErrors.length === 0, consoleErrors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.pass);
  console.log(`\n${results.length - failed.length}/${results.length} verificações passaram`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(2);
});
