// Grava o vídeo de demonstração do orçamento da GeoMarco (CDP screencast -> JPEGs com tempo real)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const DIR = __dirname;
const FR = path.join(DIR, 'frames');
fs.rmSync(FR, { recursive: true, force: true });
fs.mkdirSync(FR, { recursive: true });
const SITE = 'http://localhost:8765/';

const UI_CSS = `
html{scroll-behavior:auto!important}
#demo-ui{position:fixed;inset:0;pointer-events:none;z-index:2147483647;font-family:"Space Grotesk",Inter,system-ui,sans-serif}
#demo-ui *{box-sizing:border-box}
#demo-cursor{position:absolute;left:0;top:0;width:30px;height:30px;will-change:transform;filter:drop-shadow(0 3px 6px rgba(0,0,0,.45));transition:opacity .3s}
#demo-cursor.press svg{transform:scale(.86);transform-origin:4px 3px}
#demo-cursor svg{transition:transform .12s}
.demo-ripple{position:absolute;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;border:3px solid #ff7a1a;background:rgba(255,122,26,.18);animation:dr .6s ease-out forwards}
@keyframes dr{from{transform:scale(.2);opacity:1}to{transform:scale(1.25);opacity:0}}
#demo-leg{position:absolute;left:50%;bottom:26px;transform:translate(-50%,24px);opacity:0;transition:opacity .45s,transform .45s cubic-bezier(.2,.8,.2,1);display:flex;align-items:center;gap:16px;max-width:1080px;width:max-content;padding:15px 26px 15px 16px;border-radius:20px;background:rgba(13,37,29,.95);color:#f4ecdd;border:1px solid rgba(233,220,196,.2);box-shadow:0 24px 50px -16px rgba(0,0,0,.6)}
#demo-leg.on{opacity:1;transform:translate(-50%,0)}
#demo-leg .p{flex:none;background:#ff7a1a;color:#1b0d02;font-weight:700;font-size:15px;letter-spacing:.02em;padding:8px 14px;border-radius:999px;text-transform:uppercase}
#demo-leg .t{font-size:23px;line-height:1.3;font-weight:500;max-width:900px}
#demo-leg .t b{color:#ffb27a;font-weight:700}
.demo-anel{position:absolute;border:3px solid #ff7a1a;border-radius:16px;box-shadow:0 0 0 6px rgba(255,122,26,.22),0 0 40px rgba(255,122,26,.45);opacity:0;transition:opacity .35s, left .5s, top .5s, width .5s, height .5s;animation:pul 1.3s ease-in-out infinite}
.demo-anel.on{opacity:1}
@keyframes pul{50%{box-shadow:0 0 0 12px rgba(255,122,26,.10),0 0 50px rgba(255,122,26,.5)}}
#demo-card{position:absolute;inset:0;display:grid;place-items:center;opacity:0;transition:opacity .8s;background:radial-gradient(120% 90% at 70% 20%,#1f4a3a 0%,#14352a 45%,#0b231b 100%);color:#e9dcc4;overflow:hidden}
#demo-card.on{opacity:1}
#demo-card svg.cv{position:absolute;inset:0;width:100%;height:100%;opacity:.5}
#demo-card .in{position:relative;text-align:center;max-width:1100px;padding:0 40px}
#demo-card .marca{display:inline-flex;align-items:center;gap:14px;font-weight:700;font-size:26px;letter-spacing:.01em;margin-bottom:34px}
#demo-card .marca i{width:46px;height:46px;border-radius:13px;background:#ff7a1a;display:grid;place-items:center}
#demo-card .ey{color:#ff9a4d;font-weight:600;letter-spacing:.18em;text-transform:uppercase;font-size:17px;margin:0 0 18px}
#demo-card h1{font-size:78px;line-height:1.02;margin:0 0 24px;font-weight:700;letter-spacing:-.025em;color:#f6efe2}
#demo-card h1 em{font-style:normal;color:#ff7a1a}
#demo-card p.s{font-family:Inter,system-ui,sans-serif;font-size:24px;line-height:1.45;color:#d9ccb3;margin:0 auto;max-width:880px}
#demo-card .rod{margin-top:40px;font-family:Inter,system-ui,sans-serif;font-size:15px;color:#a99d86;letter-spacing:.04em}
#demo-card .lista{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:34px}
#demo-card .lista span{border:1px solid rgba(233,220,196,.25);border-radius:999px;padding:10px 18px;font-size:18px;color:#efe5d2;background:rgba(255,255,255,.04)}
#demo-msg{position:absolute;inset:0;display:grid;grid-template-columns:1fr 520px;gap:60px;align-items:center;padding:70px 110px 70px 120px;background:rgba(9,27,21,.9);backdrop-filter:blur(10px);opacity:0;transition:opacity .6s;color:#f2e9d8}
#demo-msg.on{opacity:1}
#demo-msg .ey{color:#ff9a4d;font-weight:600;letter-spacing:.16em;text-transform:uppercase;font-size:16px;margin:0 0 14px}
#demo-msg h2{font-size:50px;line-height:1.05;letter-spacing:-.02em;margin:0 0 26px;color:#f6efe2}
#demo-msg h2 em{font-style:normal;color:#ff7a1a}
#demo-msg ul{list-style:none;margin:0;padding:0;display:grid;gap:14px}
#demo-msg li{display:flex;gap:14px;align-items:center;font-family:Inter,system-ui,sans-serif;font-size:21px;color:#e3d7c1;opacity:0;transform:translateX(-14px);transition:.5s}
#demo-msg li.on{opacity:1;transform:none}
#demo-msg li i{flex:none;width:30px;height:30px;border-radius:50%;background:#25d366;display:grid;place-items:center}
#demo-msg .tel{height:670px;border-radius:34px;background:#0d1f19;border:1px solid rgba(233,220,196,.18);box-shadow:0 40px 80px -30px rgba(0,0,0,.8);overflow:hidden;display:flex;flex-direction:column}
#demo-msg .topo{display:flex;align-items:center;gap:12px;padding:16px 18px;background:#123329;border-bottom:1px solid rgba(233,220,196,.12)}
#demo-msg .topo .av{width:40px;height:40px;border-radius:50%;background:#ff7a1a;display:grid;place-items:center;font-weight:700;color:#1b0d02}
#demo-msg .topo b{display:block;font-size:17px}
#demo-msg .topo small{font-family:Inter,sans-serif;font-size:13px;color:#a9c9b6}
#demo-msg .chat{flex:1;overflow:hidden;padding:18px 16px;background:#0a1914 radial-gradient(rgba(233,220,196,.05) 1px,transparent 1px) 0 0/18px 18px}
#demo-msg .bolha{background:#1b4b39;border-radius:16px 4px 16px 16px;padding:14px 16px 10px;font-family:Inter,system-ui,sans-serif;font-size:14.2px;line-height:1.42;color:#eef3ee;white-space:pre-wrap;word-break:break-word;margin-left:22px;transition:transform 9s cubic-bezier(.45,0,.4,1)}
#demo-msg .bolha i{color:#b9d3c5}
#demo-msg .hora{display:block;text-align:right;font-size:11.5px;color:#9fc1ae;margin-top:6px}
`;

const UI_JS = () => {
  const t = setInterval(() => { if (window.L && L.Map) { clearInterval(t); L.Map.addInitHook(function () { window.__map = this; }); } }, 5);
  // captura o link do WhatsApp em vez de abrir outra aba
  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (a) { e.preventDefault(); e.stopPropagation(); window.__wa = a.href; }
  }, true);
  window.addEventListener('DOMContentLoaded', () => {
    const ui = document.createElement('div'); ui.id = 'demo-ui';
    ui.innerHTML = `<div id="demo-card"></div><div id="demo-msg"></div><div class="demo-anel" id="demo-anel"></div>
      <div id="demo-leg"><span class="p"></span><span class="t"></span></div>
      <div id="demo-cursor"><svg width="30" height="30" viewBox="0 0 30 30"><path d="M4 3 L4 24 L9.6 18.8 L13.4 27.2 L17.2 25.5 L13.5 17.3 L21 17.3 Z" fill="#fff" stroke="#14352a" stroke-width="1.8" stroke-linejoin="round"/></svg></div>`;
    document.body.appendChild(ui);
    const cur = ui.querySelector('#demo-cursor');
    window.__cx = -60; window.__cy = -60;
    cur.style.transform = 'translate(-60px,-60px)';
    document.addEventListener('mousemove', (e) => { window.__cx = e.clientX; window.__cy = e.clientY; cur.style.transform = `translate(${e.clientX - 4}px,${e.clientY - 3}px)`; }, true);
    document.addEventListener('mousedown', (e) => { cur.classList.add('press'); const r = document.createElement('div'); r.className = 'demo-ripple'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; ui.appendChild(r); setTimeout(() => r.remove(), 700); }, true);
    document.addEventListener('mouseup', () => cur.classList.remove('press'), true);
  });
};

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 4 / 3, locale: 'pt-BR', colorScheme: 'light' });
  const page = await ctx.newPage();
  const erros = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  ctx.on('page', (p) => { if (p !== page) p.close().catch(() => {}); });
  await page.addInitScript(UI_JS);
  await page.addInitScript((css) => { document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); }); }, UI_CSS);
  await page.goto(SITE, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // pré-carrega os blocos do satélite da área do sítio (para o mapa aparecer nítido no vídeo)
  await page.evaluate(() => { localStorage.clear(); });

  // ---------- helpers ----------
  let mx = 720, my = 560;
  async function mover(x, y, ms = 700) {
    const x0 = mx, y0 = my, t0 = Date.now();
    for (;;) { const p = Math.min(1, (Date.now() - t0) / ms), k = ease(p); await page.mouse.move(x0 + (x - x0) * k, y0 + (y - y0) * k); if (p >= 1) break; await sleep(8); }
    mx = x; my = y;
  }
  async function rolarPara(y, ms = 900) {
    await page.evaluate(async ([y, ms]) => {
      const y0 = scrollY, d = y - y0, t0 = performance.now();
      const e = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      await new Promise((res) => { const f = (now) => { const k = Math.min(1, (now - t0) / ms); scrollTo(0, y0 + d * e(k)); k < 1 ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); });
    }, [y, ms]);
  }
  async function topoDe(sel) { return page.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, sel); }
  async function mostrar(sel, alvoY = 360, ms = 800) {
    const b = await page.locator(sel).first().boundingBox();
    if (!b) return;
    if (b.y < 90 || b.y + b.height > 660) {
      const y = await page.evaluate(() => scrollY);
      await rolarPara(Math.max(0, y + b.y + b.height / 2 - alvoY), ms);
      await sleep(150);
    }
  }
  async function clicar(sel, { espera = 250, ms = 650, garantir = true, dx = 0.5, dy = 0.5 } = {}) {
    if (garantir) await mostrar(sel);
    const b = await page.locator(sel).first().boundingBox();
    await mover(b.x + b.width * dx, b.y + b.height * dy, ms);
    await sleep(espera);
    await page.mouse.down(); await sleep(90); await page.mouse.up();
  }
  async function digitar(sel, txt, atraso = 85) {
    await clicar(sel);
    await sleep(200);
    await page.keyboard.type(txt, { delay: atraso });
  }
  async function leg(p, t) {
    await page.evaluate(([p, t]) => {
      const l = document.getElementById('demo-leg');
      const set = () => { l.querySelector('.p').textContent = p; l.querySelector('.p').style.display = p ? '' : 'none'; l.querySelector('.t').innerHTML = t; l.classList.add('on'); };
      if (l.classList.contains('on')) { l.classList.remove('on'); setTimeout(set, 380); } else set();
    }, [p, t]);
    await sleep(420);
  }
  const semLeg = () => page.evaluate(() => document.getElementById('demo-leg').classList.remove('on'));
  async function anel(sel, pad = 8) {
    await page.evaluate(([s, pad]) => {
      const a = document.getElementById('demo-anel');
      if (!s) { a.classList.remove('on'); return; }
      const r = document.querySelector(s).getBoundingClientRect();
      Object.assign(a.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
      a.classList.add('on');
    }, [sel, pad]);
  }
  const semAnel = () => anel(null);
  const cursorVisivel = (v) => page.evaluate((v) => { document.getElementById('demo-cursor').style.opacity = v ? 1 : 0; }, v);
  const marcas = [];
  let T0 = 0;
  const cena = (n) => { marcas.push([n, ((Date.now() - T0) / 1000).toFixed(1)]); };

  const curvas = `<svg class="cv" viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#e9dcc4" stroke-width="1.2" opacity=".55">${Array.from({ length: 16 }, (_, i) => { const y = 40 + i * 52; return `<path d="M-20 ${y} C 240 ${y - 60 + (i % 3) * 30}, 480 ${y + 70}, 760 ${y + 10} S 1220 ${y - 80}, 1460 ${y + 20}" opacity="${0.18 + (i % 4) * 0.08}"/>`; }).join('')}</svg>`;
  const logo = `<span class="marca"><i><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1b0d02" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20 9 8l4 7 3-4 5 9z"/><circle cx="9" cy="5" r="1.6"/></svg></i>GeoMarco Topografia &amp; Engenharia</span>`;

  // ---------- gravação ----------
  const cdp = await ctx.newCDPSession(page);
  const frames = [];
  let n = 0;
  cdp.on('Page.screencastFrame', async (f) => {
    const nome = `f${String(++n).padStart(6, '0')}.jpg`;
    frames.push([nome, f.metadata.timestamp]);
    fs.writeFile(path.join(FR, nome), Buffer.from(f.data, 'base64'), () => {});
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });

  // cartão de abertura já montado antes de começar a gravar
  await page.evaluate(([curvas, logo]) => {
    const c = document.getElementById('demo-card');
    c.innerHTML = `${curvas}<div class="in">${logo}<p class="ey">Demonstração do site</p><h1>Orçamento online<br><em>em 1 minuto</em></h1><p class="s">Veja como o cliente calcula sozinho o valor do serviço — e o profissional já recebe tudo pronto no WhatsApp.</p></div>`;
    c.style.transition = 'none'; c.classList.add('on'); void c.offsetWidth; c.style.transition = '';
  }, [curvas, logo]);
  await cursorVisivel(false);
  await sleep(500);
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
  T0 = Date.now();
  cena('abertura');
  await sleep(3600);
  await page.evaluate(() => document.getElementById('demo-card').classList.remove('on'));
  await sleep(700);
  await cursorVisivel(true);
  await page.mouse.move(mx, my);

  // 1. Hero
  cena('hero');
  await leg('', 'Este é o site da <b>GeoMarco</b>. O cliente entra e já vê o botão <b>Calcular orçamento</b>.');
  await anel('.hero .btn--laranja.btn--lg', 6);
  await mover(560, 520, 1100);
  await sleep(2500);
  await semAnel();

  // 2. Serviços (carrossel)
  cena('servicos');
  await leg('Passo 1', 'Primeiro ele escolhe o serviço. É só <b>arrastar</b> — cada serviço tem foto, prazo e descrição.');
  await rolarPara((await topoDe('#coverflow')) - 90, 1300);
  await sleep(500);
  const fr = await page.locator('.coverflow__frame').boundingBox();
  const titulo = () => page.textContent('.cf-leg__titulo');
  {
    const cy = fr.y + fr.height * 0.55;
    await mover(fr.x + fr.width * 0.74, cy, 600);
    await page.mouse.down();
    for (let k = 1; k <= 26; k++) { const x = fr.x + fr.width * (0.74 - k * 0.0175); await page.mouse.move(x, cy); mx = x; await sleep(20); }
    await page.mouse.up();
    await sleep(1300);
  }
  for (let i = 0; i < 6 && !/Georref/i.test(await titulo()); i++) {
    const cy = fr.y + fr.height * 0.55;
    await mover(fr.x + fr.width * 0.66, cy, 450);
    await page.mouse.down();
    for (let k = 1; k <= 14; k++) { const x = fr.x + fr.width * (0.66 - k * 0.012); await page.mouse.move(x, cy); mx = x; await sleep(18); }
    await page.mouse.up();
    await sleep(1000);
  }
  await sleep(300);
  await leg('Passo 1', 'Um sítio para vender ou registrar? <b>Georreferenciamento</b>. Clique em <b>Orçar este serviço</b>.');
  await sleep(700);
  await clicar('.cf-leg [data-orcar]', { ms: 700, espera: 300 });
  await sleep(1300);

  // 3. Orçamento aberto -> mapa
  cena('orcamento-aberto');
  await leg('Passo 2', 'O serviço já vem marcado. Falta a área — e se o cliente <b>não souber o tamanho</b> do terreno?');
  await anel('#orc-servico', 6);
  await sleep(1900);
  await semAnel();
  await leg('Passo 2', 'Ele abre o <b>Mapa</b> e desenha o terreno direto na foto de satélite.');
  await clicar('#aba-mapa', { ms: 700, espera: 300 });
  await sleep(900);
  await rolarPara((await topoDe('#mapa')) - 205, 900);
  await page.evaluate(() => __map.invalidateSize());
  await sleep(500);
  await page.evaluate(() => __map.flyTo([-17.8351, -41.4785], 16, { duration: 2.4 }));
  await sleep(2800);
  await clicar('#mapa-desenhar', { garantir: false, ms: 700 });
  await sleep(500);
  await leg('Passo 2', 'Clica em cada <b>canto da cerca</b>… e fecha no primeiro ponto.');
  const mb = await page.locator('#mapa').boundingBox();
  const pts = [[300, 128], [392, 148], [468, 212], [552, 326], [538, 372], [232, 376], [222, 250], [300, 128]];
  for (const [x, y] of pts) {
    await mover(mb.x + x, mb.y + y, 400);
    await sleep(110);
    await page.mouse.down(); await sleep(60); await page.mouse.up();
    await sleep(170);
  }
  await sleep(700);
  cena('medidas');
  await leg('Passo 2', 'Na hora o site mede: <b>área em m², hectares e alqueires</b>, perímetro e cantos.');
  await anel('.mapa-medidas', 6);
  await mover(mb.x + mb.width + 160, mb.y + 120, 800);
  await sleep(2500);
  await semAnel();
  await leg('Passo 2', 'Um clique e essa área vai <b>direto para o orçamento</b>.');
  await clicar('#mapa-usar', { ms: 650, espera: 300 });
  await sleep(1300);

  // 4. Etapa 1 do orçamento já preenchida
  cena('etapa1');
  await leg('Passo 3', 'Serviço e área preenchidos sozinhos. Do lado, a <b>estimativa já aparece</b>.');
  await rolarPara((await topoDe('#painel-orcamento')) - 80, 800);
  await anel('#orc-resultado', 4);
  await sleep(2300);
  await semAnel();
  await clicar('#orc-avancar', { ms: 700 });
  await sleep(700);

  // 5. Etapa 2: relevo e vegetação
  cena('etapa2');
  await leg('Passo 3', 'Como é o terreno? Cada escolha <b>muda o preço na hora</b>, sem esperar ninguém.');
  await sleep(300);
  await clicar('label:has(input[name="relevo"][value="ondulado"])', { ms: 650, espera: 250 });
  await sleep(1200);
  await clicar('label:has(input[name="vegetacao"][value="pasto"])', { ms: 650, espera: 250 });
  await sleep(1400);
  await clicar('#orc-avancar', { ms: 700 });
  await sleep(700);

  // 6. Etapa 3: distância, urgência, extras
  cena('etapa3');
  await leg('Passo 3', 'Distância da sede: até <b>30 km o deslocamento é grátis</b>. Acima disso, entra no cálculo.');
  await anel('.orc__etapa[data-etapa="3"] .campo', 6);
  const kmb = await page.locator('#orc-km').boundingBox();
  await mover(kmb.x + kmb.width * 0.025, kmb.y + kmb.height / 2, 700);
  await sleep(200);
  await page.mouse.down();
  for (let k = 1; k <= 26; k++) { const x = kmb.x + kmb.width * (0.025 + k * 0.0035); await page.mouse.move(x, kmb.y + kmb.height / 2); mx = x; await sleep(24); }
  await page.mouse.up();
  await sleep(1300);
  await semAnel();
  await leg('Passo 3', 'Precisa com pressa? <b>Urgente</b> soma 30% e o prazo cai. Os extras somam na hora.');
  await clicar('label:has(input[name="urgencia"][value="urgente"])', { ms: 650 });
  await sleep(1500);
  await clicar('label:has(input[name="urgencia"][value="normal"])', { ms: 550 });
  await sleep(600);
  await clicar('#orc-extras label:has(input[value="cartorio"])', { ms: 650 });
  await sleep(700);
  await clicar('#orc-extras label:has(input[value="art"])', { ms: 550 });
  await sleep(800);

  // 7. Detalhamento transparente
  cena('detalhe');
  await rolarPara((await topoDe('#painel-orcamento')) - 80, 700);
  await leg('', 'Tudo transparente: <b>cada linha do cálculo</b>, a faixa de preço e o prazo estimado.');
  await anel('#orc-tabela', 6);
  const tb = await page.locator('#orc-tabela').boundingBox();
  await mover(tb.x + tb.width * 0.7, tb.y + tb.height - 12, 800);
  await sleep(2600);
  await semAnel();
  await clicar('#orc-avancar', { ms: 700 });
  await sleep(700);

  // 8. Etapa 4: dados + validação
  cena('etapa4');
  await leg('Passo 4', 'Por último, os dados do cliente. Se faltar algo, <b>o site avisa</b> e não deixa enviar.');
  await clicar('#orc-whats-btn', { ms: 700, espera: 250 });
  await sleep(1800);
  await leg('Passo 4', 'Nome, cidade e WhatsApp — o número já é <b>formatado sozinho</b>.');
  await digitar('#orc-nome', 'João Pereira', 60);
  await digitar('#orc-cidade', 'Teófilo Otoni', 55);
  await digitar('#orc-whats', '33988776655', 70);
  await page.keyboard.press('Tab');
  await sleep(700);
  await leg('Passo 4', 'E envia o pedido para o <b>WhatsApp da empresa</b>.');
  await clicar('#orc-whats-btn', { ms: 700, espera: 350 });
  await sleep(400);

  // 9. Mensagem que chega ao profissional
  cena('mensagem');
  const wa = await page.evaluate(() => window.__wa);
  const texto = decodeURIComponent(new URL(wa).searchParams.get('text') || '');
  await semLeg();
  await cursorVisivel(false);
  await page.evaluate((texto) => {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const html = esc(texto).replace(/\*([^*\n]+)\*/g, '<b>$1</b>').replace(/_([^_\n]+)_/g, '<i>$1</i>');
    const ck = '<i><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06381c" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i>';
    const m = document.getElementById('demo-msg');
    m.innerHTML = `<div><p class="ey">O que o profissional recebe</p><h2>O pedido chega <em>pronto</em> no WhatsApp</h2><ul>
      ${['Serviço e área já medida', 'Relevo, vegetação e distância', 'Extras escolhidos pelo cliente', 'Cálculo, faixa de preço e prazo', 'Nome, cidade e WhatsApp do cliente'].map((t) => `<li>${ck}${t}</li>`).join('')}</ul>
      <p style="font-family:Inter,sans-serif;font-size:20px;color:#bcae95;margin:28px 0 0;line-height:1.45">Sem perguntar medida, sem ida e volta de mensagens:<br>é só conferir e marcar a visita técnica.</p></div>
      <div class="tel"><div class="topo"><span class="av">GM</span><div><b>GeoMarco · Atendimento</b><small>Nova mensagem do site</small></div></div>
      <div class="chat"><div class="bolha">${html}<span class="hora">agora</span></div></div></div>`;
    m.classList.add('on');
    let i = 0; const lis = m.querySelectorAll('li');
    const iv = setInterval(() => { if (i >= lis.length) return clearInterval(iv); lis[i++].classList.add('on'); }, 650);
    setTimeout(() => { const b = m.querySelector('.bolha'), c = m.querySelector('.chat'); const d = b.offsetHeight - c.clientHeight + 40; if (d > 0) b.style.transform = `translateY(${-d}px)`; }, 2200);
  }, texto);
  await sleep(11500);

  // 10. Outras ferramentas + encerramento
  cena('encerramento');
  await page.evaluate(([curvas, logo]) => {
    const c = document.getElementById('demo-card');
    c.innerHTML = `${curvas}<div class="in">${logo}<h1 style="font-size:64px">Mais tempo no campo,<br><em>menos tempo no telefone.</em></h1>
      <p class="s">Além do orçamento, o site traz mais 7 ferramentas para o cliente:</p>
      <div class="lista"><span>Diagnóstico do serviço</span><span>Mapa de satélite</span><span>Conversor de medidas</span><span>Inclinação do terreno</span><span>Lista de documentos</span><span>Agendar visita</span><span>Acompanhar protocolo</span></div>
      <p class="rod">Empresa fictícia · valores de exemplo · site demonstrativo Vortex Digital</p></div>`;
    c.classList.add('on');
    document.getElementById('demo-msg').classList.remove('on');
  }, [curvas, logo]);
  await sleep(6200);
  cena('fim');
  const fim = Date.now();
  await cdp.send('Page.stopScreencast');
  await sleep(800);
  fs.writeFileSync(path.join(DIR, 'frames.json'), JSON.stringify({ frames, fim: fim / 1000 }));
  console.log('cenas:', JSON.stringify(marcas));
  console.log('frames:', frames.length, 'duração:', ((fim - T0) / 1000).toFixed(1), 's');
  console.log('erros:', erros.length ? erros : 'nenhum');
  await browser.close();
})();
