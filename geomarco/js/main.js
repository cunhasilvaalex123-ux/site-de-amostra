/* =====================================================================
   GeoMarco — lógica do site (JavaScript puro)
   ===================================================================== */
(function () {
  "use strict";

  const CFG = window.GEO_CONFIG;
  const SERV = CFG.servicos;
  const servPorId = Object.fromEntries(SERV.map((s) => [s.id, s]));
  const barraOrc = document.getElementById("barra-orc");
  let orcVisivel = false, orcOk = false;
  const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ponteiroFino = window.matchMedia("(pointer: fine)").matches;

  /* =================================================================
     UTILITÁRIOS
     ================================================================= */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icone = (id, cls = "") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  const nf = (casas = 0, min = 0) => new Intl.NumberFormat("pt-BR", { minimumFractionDigits: min, maximumFractionDigits: casas });
  const fmt = (n, casas = 2) => nf(casas).format(n);
  const fmtFixo = (n, casas = 2) => nf(casas, casas).format(n);
  const moeda = (n) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(Math.round(n));
  const moedaCent = (n) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 }).format(n);

  /** Aceita "1.234,56", "1234,56", "1234.56", "1.500" (milhar) e "2". */
  function lerNumero(txt) {
    if (txt == null) return NaN;
    let s = String(txt).trim().replace(/\s|R\$|m²|m2/gi, "");
    if (!s) return NaN;
    if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    if (!/^-?\d*\.?\d+$/.test(s) && !/^-?\d+\.?$/.test(s)) return NaN;
    return parseFloat(s);
  }

  function linkWhats(texto) {
    return `https://wa.me/${CFG.empresa.whatsapp}?text=${encodeURIComponent(texto)}`;
  }
  function abrirWhats(texto) {
    // link real clicado por código: abre o app no celular e uma nova aba no computador
    const a = document.createElement("a");
    a.href = linkWhats(texto); a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  }

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("visivel");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("visivel"), 2800);
  }

  async function copiar(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      toast("Resumo copiado.");
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = texto; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      ta.remove();
      toast(ok ? "Resumo copiado." : "Não foi possível copiar automaticamente.");
    }
  }

  const armazenamento = {
    ler(chave, padrao) { try { const v = localStorage.getItem(chave); return v ? JSON.parse(v) : padrao; } catch (e) { return padrao; } },
    gravar(chave, valor) { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) { /* modo privado ou cheio */ } }
  };

  /* ---------- Telefone: máscara e validação ---------- */
  function mascararTel(v) {
    const d = v.replace(/\D/g, "").slice(0, 11);
    if (d.length === 0) return "";
    if (d.length < 3) return `(${d}`;
    if (d.length < 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length < 11) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  }
  const telValido = (v) => /^\(\d{2}\) 9\d{4}-\d{4}$/.test(v) || /^\(\d{2}\) [2-5]\d{3}-\d{4}$/.test(v);
  $$("[data-mascara-tel]").forEach((inp) => inp.addEventListener("input", () => {
    const pos = inp.value.length;
    inp.value = mascararTel(inp.value);
    if (document.activeElement === inp && pos === inp.value.length) inp.setSelectionRange(inp.value.length, inp.value.length);
  }));

  function marcarErro(input, msg) {
    const campo = input.closest(".campo");
    if (!campo) return;
    campo.classList.toggle("erro", !!msg);
    const out = $(".campo__erro", campo);
    if (out) out.textContent = msg || "";
    input.setAttribute("aria-invalid", msg ? "true" : "false");
  }

  /* ---------- Preço "a partir de" em texto ---------- */
  function precoTexto(s) {
    const c = s.cobranca;
    if (c.tipo === "m2") return `${moeda(c.fixo)} + ${moedaCent(c.taxa)}/m²`;
    if (c.tipo === "ha") return `${moeda(c.fixo)} + ${moeda(c.taxa)}/ha`;
    return `${moeda(c.taxa)}/m² · mín. ${moeda(c.minimo)}`;
  }
  const prazoTexto = (p) => `${p[0]} a ${p[1]} dias úteis`;

  /* ---------- Arte gerada por código (reserva quando a foto não carrega) ---------- */
  function arteServico(id) {
    let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => ((h = (h * 1664525 + 1013904223) >>> 0) / 4294967296);
    const cx = 260 + rnd() * 120, cy = 220 + rnd() * 120;
    let curvas = "";
    for (let i = 1; i <= 14; i++) {
      const r = i * 34;
      let d = "";
      for (let a = 0; a <= 64; a++) {
        const t = (a / 64) * Math.PI * 2;
        const rr = r * (1 + 0.12 * Math.sin(t * 3 + i * 0.6 + rnd() * 0.2) + 0.06 * Math.cos(t * 5 + i));
        d += `${a ? "L" : "M"}${(cx + Math.cos(t) * rr * 1.2).toFixed(1)} ${(cy + Math.sin(t) * rr).toFixed(1)}`;
      }
      curvas += `<path d="${d}Z" stroke="${i % 5 === 0 ? "#ff7a1a" : "#e9dcc4"}" stroke-opacity="${i % 5 === 0 ? 0.8 : 0.22}" stroke-width="${i % 5 === 0 ? 2 : 1.2}"/>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 760"><defs><radialGradient id="g" cx="0.6" cy="0.35"><stop offset="0" stop-color="#245a46"/><stop offset="1" stop-color="#0d251d"/></radialGradient></defs><rect width="640" height="760" fill="url(#g)"/><g fill="none">${curvas}</g><g stroke="#e9dcc4" stroke-opacity=".08">${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 80} 0V760M0 ${i * 95}H640"/>`).join("")}</g><circle cx="${cx}" cy="${cy}" r="7" fill="#ff7a1a"/><circle cx="${cx}" cy="${cy}" r="18" fill="none" stroke="#ff7a1a" stroke-width="2"/></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function imgServico(s, extra = "") {
    return `<img src="${s.img || arteServico(s.id)}" alt="${esc(s.alt)}" loading="lazy" decoding="async" ${extra} data-arte="${s.id}">`;
  }
  // troca para a arte se a foto não existir
  document.addEventListener("error", (e) => {
    const el = e.target;
    if (el.tagName === "IMG" && el.dataset.arte && !el.dataset.trocada) {
      el.dataset.trocada = "1";
      el.src = arteServico(el.dataset.arte);
    }
  }, true);

  /* =================================================================
     MENU, PROGRESSO E LINK ATIVO
     ================================================================= */
  const menu = $("#menu");
  const nav = $("#menu-nav");
  const toggle = $(".menu__toggle");
  const barraProg = $(".progresso-leitura span");

  function aoRolar() {
    const y = window.scrollY;
    menu.classList.toggle("rolou", y > 30);
    const h = document.documentElement.scrollHeight - innerHeight;
    barraProg.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
  }
  addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  function fecharMenu() {
    nav.classList.remove("aberto"); menu.classList.remove("aberto");
    toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Abrir menu");
    toggle.innerHTML = icone("menu");
  }
  toggle.addEventListener("click", () => {
    const abrir = !nav.classList.contains("aberto");
    if (!abrir) return fecharMenu();
    nav.classList.add("aberto"); menu.classList.add("aberto");
    toggle.setAttribute("aria-expanded", "true"); toggle.setAttribute("aria-label", "Fechar menu");
    toggle.innerHTML = icone("fechar");
  });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) fecharMenu(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("aberto")) { fecharMenu(); toggle.focus(); } });

  const linksMenu = $$(".menu__nav a[href^='#']:not(.btn)");
  const obsSecoes = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (en.isIntersecting) linksMenu.forEach((a) => a.classList.toggle("ativo", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["servicos", "ferramentas", "como-funciona", "portfolio", "faq", "contato"].forEach((id) => { const el = document.getElementById(id); if (el) obsSecoes.observe(el); });

  /* =================================================================
     HERO — curvas de nível animadas (marching squares sobre ruído)
     ================================================================= */
  (function curvasHero() {
    const canvas = $(".hero__curvas");
    const ctx = canvas.getContext("2d");
    const hero = $(".hero");
    // ruído de valor 3D suave, determinístico
    const perm = new Uint8Array(512);
    (function () { const p = Array.from({ length: 256 }, (_, i) => i); let s = 7; for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) perm[i] = p[i & 255]; })();
    const hash = (x, y, z) => perm[(perm[(perm[x & 255] + y) & 511] + z) & 511] / 255;
    const sm = (t) => t * t * (3 - 2 * t);
    function ruido(x, y, z) {
      const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
      const xf = sm(x - xi), yf = sm(y - yi), zf = sm(z - zi);
      const l = (a, b, t) => a + (b - a) * t;
      const c = (dx, dy, dz) => hash(xi + dx, yi + dy, zi + dz);
      return l(l(l(c(0, 0, 0), c(1, 0, 0), xf), l(c(0, 1, 0), c(1, 1, 0), xf), yf),
               l(l(c(0, 0, 1), c(1, 0, 1), xf), l(c(0, 1, 1), c(1, 1, 1), xf), yf), zf);
    }
    let W = 0, H = 0, dpr = 1, cel = 14, cols = 0, rows = 0, campo = new Float32Array(0);
    function medir() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      cel = W < 700 ? 16 : 14;
      cols = Math.ceil(W / cel) + 1; rows = Math.ceil(H / cel) + 1;
      campo = new Float32Array(cols * rows);
    }
    const NIVEIS = 16;
    function desenhar(t) {
      const esc = 0.0042;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = i * cel * esc, y = j * cel * esc;
        // relevo: dois morros + detalhe, inclinado para a direita (onde fica o "ponto")
        let v = ruido(x, y, t) * 0.65 + ruido(x * 2.1 + 5, y * 2.1, t * 1.3) * 0.35;
        v = v * 0.85 + (i / cols) * 0.18;
        campo[j * cols + i] = v;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;
      for (let n = 1; n < NIVEIS; n++) {
        const nivel = 0.12 + (n / NIVEIS) * 0.85;
        const mestra = n % 4 === 0;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
          const a = campo[j * cols + i], b = campo[j * cols + i + 1], c = campo[(j + 1) * cols + i + 1], d = campo[(j + 1) * cols + i];
          const caso = (a > nivel ? 8 : 0) | (b > nivel ? 4 : 0) | (c > nivel ? 2 : 0) | (d > nivel ? 1 : 0);
          if (caso === 0 || caso === 15) continue;
          const x0 = i * cel, y0 = j * cel;
          const it = (p, q) => (nivel - p) / (q - p);
          const T = [x0 + it(a, b) * cel, y0], R = [x0 + cel, y0 + it(b, c) * cel], B = [x0 + it(d, c) * cel, y0 + cel], L = [x0, y0 + it(a, d) * cel];
          const seg = (p, q) => { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); };
          switch (caso) {
            case 1: case 14: seg(L, B); break;
            case 2: case 13: seg(B, R); break;
            case 3: case 12: seg(L, R); break;
            case 4: case 11: seg(T, R); break;
            case 5: seg(L, T); seg(B, R); break;
            case 6: case 9: seg(T, B); break;
            case 7: case 8: seg(L, T); break;
            case 10: seg(T, R); seg(L, B); break;
          }
        }
        ctx.strokeStyle = mestra ? "rgba(255,122,26,.42)" : "rgba(233,220,196,.13)";
        ctx.lineWidth = mestra ? 1.4 : 1;
        ctx.stroke();
      }
    }
    medir();
    let t = 0, ultimo = 0, ativo = true, raf = 0;
    function loop(ts) {
      raf = requestAnimationFrame(loop);
      if (!ativo || ts - ultimo < 40) return;
      t += (ts - (ultimo || ts)) * 0.000045;
      ultimo = ts;
      desenhar(t);
    }
    desenhar(0);
    if (!reduzMovimento) {
      raf = requestAnimationFrame(loop);
      new IntersectionObserver(([en]) => { ativo = en.isIntersecting; }).observe(hero);
      document.addEventListener("visibilitychange", () => { ativo = !document.hidden; ultimo = 0; });
    }
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { medir(); desenhar(t); }, 150); });
  })();

  /* ---------- Contadores do hero ---------- */
  function contar(el) {
    const alvo = +el.dataset.contar, pre = el.dataset.prefixo || "", suf = el.dataset.sufixo || "";
    if (reduzMovimento) { el.textContent = pre + fmt(alvo, 0) + suf; return; }
    const ini = performance.now(), dur = 1600;
    (function passo(agora) {
      const p = Math.min(1, (agora - ini) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(Math.round(alvo * e), 0) + suf;
      if (p < 1) requestAnimationFrame(passo);
    })(ini);
  }
  setTimeout(() => $$("[data-contar]").forEach(contar), 300);

  /* ---------- Revelar ao rolar ---------- */
  const obsReveal = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("visivel"); obsReveal.unobserve(en.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  function observarReveal(ctx = document) { $$(".reveal:not(.visivel)", ctx).forEach((el) => obsReveal.observe(el)); }

  /* =================================================================
     COVERFLOW — porte em JS puro do CoverflowCarousel (21st.dev)
     Mesma matemática: posição fracionária, anel sem clones, rampa com
     "falloff", assentamento exponencial e arremesso limitado a 2 cards.
     ================================================================= */
  function criarCoverflow(raiz, slides, opcoes = {}) {
    const o = Object.assign({ rotate: 44, depth: 0.6, falloff: 0.56, fade: 0.1, gap: 0.05, loop: true, aoAtivar: null, aoEscolher: null }, opcoes);
    const count = slides.length;
    const frame = $(".coverflow__frame", raiz);
    const trilho = $(".coverflow__trilho", raiz);
    const legenda = $(".coverflow__legenda", raiz);
    const pontos = $(".coverflow__pontos", raiz);

    trilho.innerHTML = slides.map((s, i) => `
      <div class="cf-card" role="group" aria-roledescription="slide" aria-label="${i + 1} de ${count}: ${esc(s.nome)}" data-i="${i}">
        ${imgServico(s, 'draggable="false"')}
        <span class="cf-card__num">${String(i + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}</span>
        <span class="cf-card__icone">${icone(s.icone)}</span>
        <div class="cf-card__sobre"><span class="cf-card__rotulo">${esc(s.rotulo)}</span><div class="cf-card__nome">${esc(s.nome)}</div></div>
      </div>`).join("");
    pontos.innerHTML = slides.map((s, i) => `<button type="button" aria-label="Ir para ${esc(s.nome)}" aria-current="false" data-i="${i}"></button>`).join("");
    const cards = $$(".cf-card", trilho);

    let pos = 0, target = 0, width = 0, raf = null, drag = null, selected = -1;
    const indexAt = (p) => ((Math.round(p) % count) + count) % count;
    const clamp = (p) => (o.loop ? p : Math.max(0, Math.min(count - 1, p)));

    function paint() {
      if (!width) return;
      const pitch = width * (1 + o.gap);
      cards.forEach((card, index) => {
        let offset = index - pos;
        if (o.loop) { offset = ((offset % count) + count) % count; if (offset > count / 2) offset -= count; }
        const distance = Math.abs(offset);
        const ramp = Math.pow(distance, o.falloff);
        const tilt = Math.min(o.rotate * ramp, 82) * Math.sign(offset);
        card.style.transform = `translateX(calc(-50% + ${offset * pitch}px)) translateZ(${-o.depth * width * ramp}px) rotateY(${-tilt}deg)`;
        const edge = o.loop ? Math.min(1, Math.max(0, count / 2 - distance)) : 1;
        card.style.opacity = String(Math.max(0, 1 - o.fade * distance) * edge);
        card.style.zIndex = String(100 - Math.round(distance));
      });
    }

    function setSelected(i) {
      if (i === selected) return;
      selected = i;
      cards.forEach((c, k) => c.classList.toggle("ativo", k === i));
      $$("button", pontos).forEach((b, k) => b.setAttribute("aria-current", String(k === i)));
      const s = slides[i];
      legenda.innerHTML = `<div class="cf-leg">
        <p class="cf-leg__titulo">${esc(s.nome)}</p>
        <p class="cf-leg__sub">${esc(s.descricao)}</p>
        <dl class="cf-leg__meta">
          <div><dt>Prazo médio</dt><dd>${prazoTexto(s.prazo)}</dd></div>
          <div><dt>Exemplo</dt><dd>${precoTexto(s)}</dd></div>
        </dl>
        <button type="button" class="btn btn--laranja" data-orcar="${s.id}">${icone("calc")}Orçar este serviço</button>
      </div>`;
      if (o.aoAtivar) o.aoAtivar(s, i);
    }

    function settle(t) {
      if (raf !== null) cancelAnimationFrame(raf);
      target = t;
      setSelected(indexAt(t));
      if (reduzMovimento) { pos = t; paint(); raf = null; return; }
      const step = () => {
        const remaining = target - pos;
        if (Math.abs(remaining) < 0.0004) { pos = target; paint(); raf = null; return; }
        pos += remaining * 0.16;
        paint();
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    const goTo = (index) => settle(clamp(o.loop ? index + Math.round((target - index) / count) * count : index));
    const nudge = (by) => settle(clamp(Math.round(target) + by));

    frame.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      if (raf !== null) { cancelAnimationFrame(raf); raf = null; }
      frame.setPointerCapture(e.pointerId);
      target = pos;
      drag = { id: e.pointerId, x: e.clientX, x0: e.clientX, pos, v: 0, t: performance.now() };
    });
    frame.addEventListener("pointermove", (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const pitch = width * (1 + o.gap);
      if (!pitch) return;
      const now = performance.now(), previous = pos;
      pos = clamp(drag.pos - (e.clientX - drag.x) / pitch);
      drag.v = ((pos - previous) / Math.max(now - drag.t, 1)) * 1000;
      drag.t = now;
      setSelected(indexAt(pos));
      paint();
    });
    function fimArraste(e) {
      if (!drag || drag.id !== e.pointerId) return;
      const moveu = Math.abs(e.clientX - drag.x0);
      const v = drag.v;
      drag = null;
      if (moveu < 6 && e.type === "pointerup") {
        // foi um toque: card central abre o orçamento, os outros vêm para o centro
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const card = el && el.closest(".cf-card");
        if (card) {
          const i = +card.dataset.i;
          settle(clamp(Math.round(pos)));
          if (i === indexAt(pos) && o.aoEscolher) o.aoEscolher(slides[i]);
          else goTo(i);
          return;
        }
      }
      const carried = Math.max(-2, Math.min(2, v * 0.18));
      settle(clamp(Math.round(pos + carried)));
    }
    frame.addEventListener("pointerup", fimArraste);
    frame.addEventListener("pointercancel", fimArraste);
    frame.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); nudge(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); nudge(1); }
      else if (e.key === "Enter" && o.aoEscolher) { e.preventDefault(); o.aoEscolher(slides[selected]); }
    });
    $(".coverflow__nav--prev", raiz).addEventListener("click", () => nudge(-1));
    $(".coverflow__nav--next", raiz).addEventListener("click", () => nudge(1));
    pontos.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) goTo(+b.dataset.i); });

    const medir = () => { width = cards[0] ? cards[0].offsetWidth : 0; paint(); };
    new ResizeObserver(medir).observe(frame);
    medir();
    setSelected(0);
    return { goTo, nudge };
  }

  /* =================================================================
     SERVIÇOS — carrossel + cards
     ================================================================= */
  const coverflow = criarCoverflow($("#coverflow"), SERV, {
    aoEscolher: (s) => abrirFerramenta("orcamento", { servico: s.id })
  });

  $("#cards-servico").innerHTML = SERV.map((s, i) => `
    <article class="card-servico reveal" style="transition-delay:${(i % 3) * 80}ms">
      <div class="card-servico__img">${imgServico(s)}<span class="card-servico__icone">${icone(s.icone)}</span></div>
      <div class="card-servico__corpo">
        <span class="card-servico__rotulo">${esc(s.rotulo)}</span>
        <h3>${esc(s.nome)}</h3>
        <p>${esc(s.descricao)}</p>
        <dl>
          <div><dt>Para quem</dt><dd>${esc(s.paraQuem)}</dd></div>
          <div><dt>Prazo médio</dt><dd>${prazoTexto(s.prazo)}</dd></div>
          <div><dt>Exemplo</dt><dd class="preco">${precoTexto(s)}</dd></div>
        </dl>
        <button type="button" class="btn btn--laranja btn--bloco" data-orcar="${s.id}">${icone("calc")}Orçar este serviço</button>
      </div>
    </article>`).join("");

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-orcar]");
    if (b) { e.preventDefault(); abrirFerramenta("orcamento", { servico: b.dataset.orcar }); }
    const f = e.target.closest("[data-abrir-ferramenta]");
    if (f) { e.preventDefault(); fecharMenu(); abrirFerramenta(f.dataset.abrirFerramenta); }
  });

  /* =================================================================
     ABAS DAS FERRAMENTAS
     ================================================================= */
  const abas = $$(".abas [role='tab']");
  const ganchosAba = {};
  function mostrarAba(nome, focar = false) {
    abas.forEach((b) => {
      const sel = b.dataset.aba === nome;
      b.setAttribute("aria-selected", String(sel));
      b.tabIndex = sel ? 0 : -1;
      document.getElementById(b.getAttribute("aria-controls")).hidden = !sel;
      if (sel) {
        if (focar) b.focus();
        b.scrollIntoView({ block: "nearest", inline: "center", behavior: reduzMovimento ? "auto" : "smooth" });
      }
    });
    if (ganchosAba[nome]) ganchosAba[nome]();
    atualizarBarraOrc();
  }
  abas.forEach((b, i) => {
    b.addEventListener("click", () => mostrarAba(b.dataset.aba));
    b.addEventListener("keydown", (e) => {
      let j = null;
      if (e.key === "ArrowRight") j = (i + 1) % abas.length;
      else if (e.key === "ArrowLeft") j = (i - 1 + abas.length) % abas.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = abas.length - 1;
      if (j !== null) { e.preventDefault(); mostrarAba(abas[j].dataset.aba, true); }
    });
  });

  function abrirFerramenta(nome, opts = {}) {
    if (nome === "orcamento" && opts.servico) orc.definirServico(opts.servico);
    if (nome === "orcamento" && opts.areaM2) orc.definirArea(opts.areaM2);
    if (nome === "orcamento" && (opts.servico || opts.areaM2)) orc.irPara(1);
    mostrarAba(nome);
    const painel = document.getElementById("painel-" + nome);
    const y = (opts.rolarAte === "painel" ? painel : $("#ferramentas .abas")).getBoundingClientRect().top + scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--menu-h")) || 68) - 12;
    scrollTo({ top: y, behavior: reduzMovimento ? "auto" : "smooth" });
  }

  const opcoesServico = (comVazio) => (comVazio ? `<option value="">Selecione o serviço</option>` : "") + SERV.map((s) => `<option value="${s.id}">${esc(s.nome)}</option>`).join("");

  /* =================================================================
     A) DIAGNÓSTICO
     ================================================================= */
  const quiz = (function () {
    const perguntas = [
      { id: "tipo", p: "O imóvel é urbano ou rural?", op: [
        { v: "urbano", t: "Urbano", d: "Lote, casa ou prédio na cidade", i: "predio" },
        { v: "rural", t: "Rural", d: "Sítio, chácara ou fazenda", i: "gnss" } ] },
      { id: "objetivo", p: "Qual é o seu objetivo?", op: [
        { v: "vender", t: "Vender ou comprar", d: "Transferir o imóvel", i: "documento" },
        { v: "heranca", t: "Herança / inventário", d: "Partilha entre herdeiros", i: "lista" },
        { v: "construir", t: "Construir ou reformar", d: "Projeto e obra", i: "predio" },
        { v: "dividir", t: "Dividir o terreno", d: "Separar em partes", i: "regua" },
        { v: "regularizar", t: "Regularizar sem escritura", d: "Imóvel sem documento no meu nome", i: "marco" },
        { v: "financiamento", t: "Financiamento", d: "Banco pediu planta/documentos", i: "calc" } ] },
      { id: "escritura", p: "O imóvel tem escritura ou matrícula no cartório?", op: [
        { v: "sim", t: "Sim, tem matrícula", d: "No meu nome ou da família", i: "check" },
        { v: "nao", t: "Não tem", d: "Só contrato, recibo ou posse", i: "fechar" },
        { v: "naosei", t: "Não sei", d: "Preciso verificar", i: "pergunta" } ] },
      { id: "construcao", p: "Já existe construção no terreno?", op: [
        { v: "sim", t: "Sim, já construído", d: "Casa, galpão ou comércio", i: "predio" },
        { v: "nao", t: "Não, está vazio", d: "Terreno limpo ou com mato", i: "mapa" },
        { v: "vai", t: "Ainda vou construir", d: "Obra nos próximos meses", i: "estacao" } ] },
      { id: "tamanho", p: "Qual o tamanho aproximado?", op: [
        { v: "p", t: "Até 1.000 m²", d: "Lote urbano comum", i: "regua" },
        { v: "m", t: "1.000 m² a 2 ha", d: "Chácara ou área grande", i: "mapa" },
        { v: "g", t: "2 a 50 ha", d: "Sítio", i: "gnss" },
        { v: "gg", t: "Mais de 50 ha", d: "Fazenda", i: "drone" } ] }
    ];
    let passo = 0; const r = {};
    const corpo = $("#quiz .quiz__corpo"), barra = $("#quiz .quiz__barra span");

    function recomendar(r) {
      const lista = [];
      const add = (id, porque) => { if (!lista.find((x) => x.id === id)) lista.push({ id, porque }); };
      const rural = r.tipo === "rural", semDoc = r.escritura === "nao" || r.objetivo === "regularizar";
      if (semDoc) {
        add("usucapiao", "Sem escritura no seu nome, o caminho mais comum é a usucapião, que exige planta e memorial descritivo técnicos.");
        if (rural) add("georreferenciamento", "Em imóvel rural, a planta da usucapião precisa ser georreferenciada e certificada no SIGEF/INCRA.");
      }
      if (rural && ["vender", "heranca", "dividir", "financiamento"].includes(r.objetivo)) add("georreferenciamento", "Para transferir, partilhar, dividir ou dar em garantia um imóvel rural, o cartório exige o georreferenciamento certificado.");
      if (!rural && r.objetivo === "dividir") add("desmembramento", "Dividir um lote urbano exige planta e memorial do desmembramento aprovados na prefeitura e registrados no cartório.");
      if (rural && r.objetivo === "dividir") add("rural", "O levantamento rural mostra onde passar as novas divisas antes do georreferenciamento das partes.");
      if (r.objetivo === "construir" || r.construcao === "vai") {
        add(rural ? "rural" : "planialtimetrico", "Antes de projetar, é preciso conhecer as medidas reais e o relevo do terreno.");
        add("arquitetonico", "Com o levantamento em mãos, o projeto aproveita o terreno e já sai pronto para aprovação.");
        add("locacao", "Na hora da obra, a locação marca no chão a posição exata das fundações.");
      }
      if (r.construcao === "sim" && ["vender", "heranca", "financiamento", "regularizar"].includes(r.objetivo)) add("asbuilt", "A construção existente precisa estar averbada; o as built gera as plantas para regularizar.");
      if (!rural && ["vender", "heranca", "financiamento"].includes(r.objetivo)) add("planialtimetrico", "O levantamento confirma se as medidas reais batem com a matrícula, evitando surpresas na venda ou no banco.");
      if (r.tamanho === "gg" || (rural && r.tamanho === "g" && r.objetivo !== "construir")) add("drone", "Em áreas grandes, o drone mapeia tudo em poucas horas e reduz o custo de campo.");
      if (!lista.length) add(rural ? "rural" : "planialtimetrico", "É o ponto de partida: mede o terreno como ele é hoje e orienta os próximos passos.");
      return lista.slice(0, 3);
    }

    function render() {
      barra.style.width = `${(passo / perguntas.length) * 100}%`;
      if (passo >= perguntas.length) return resultado();
      const q = perguntas[passo];
      corpo.innerHTML = `<div class="quiz__passo">
        <span class="quiz__num">PERGUNTA ${passo + 1} DE ${perguntas.length}</span>
        <p class="quiz__pergunta" id="quiz-p">${q.p}</p>
        <div class="quiz__opcoes" role="group" aria-labelledby="quiz-p">
          ${q.op.map((o) => `<button type="button" class="quiz__opcao" data-v="${o.v}">${icone(o.i)}<span>${o.t}<small>${o.d}</small></span></button>`).join("")}
        </div>
        ${passo > 0 ? `<button type="button" class="quiz__voltar">Voltar</button>` : ""}
      </div>`;
    }
    function resultado() {
      const recs = recomendar(r);
      corpo.innerHTML = `<div class="quiz__passo quiz__resultado">
        <span class="quiz__num">RESULTADO</span>
        <h4>${recs.length > 1 ? "Os serviços indicados para você" : "O serviço indicado para você"}</h4>
        ${recs.map((x, i) => { const s = servPorId[x.id]; return `<div class="recomendacao">
          ${imgServico(s)}
          <div><span class="recomendacao__tag">${i === 0 ? "Principal" : "Complementar"} · ${prazoTexto(s.prazo)}</span>
          <h5>${esc(s.nome)}</h5><p>${esc(x.porque)}</p>
          <button type="button" class="btn btn--laranja" data-orcar="${s.id}">${icone("calc")}Fazer orçamento deste serviço</button></div>
        </div>`; }).join("")}
        <button type="button" class="quiz__voltar" data-recomecar>Refazer o diagnóstico</button>
      </div>`;
    }
    corpo.addEventListener("click", (e) => {
      const op = e.target.closest(".quiz__opcao");
      if (op) { r[perguntas[passo].id] = op.dataset.v; passo++; render(); $(".quiz__opcao, .recomendacao .btn", corpo)?.focus({ preventScroll: true }); return; }
      if (e.target.closest("[data-recomecar]")) { passo = 0; render(); return; }
      if (e.target.closest(".quiz__voltar")) { passo = Math.max(0, passo - 1); render(); }
    });
    render();
    return { recomendar };
  })();

  /* =================================================================
     Geodésia (reserva caso o Turf.js não carregue) — mesmas fórmulas
     do Turf: área esférica e distância de Haversine, R = 6.371.008,8 m
     ================================================================= */
  const RAIO = 6371008.8;
  const rad = (g) => (g * Math.PI) / 180;
  function areaGeodesica(pts) { // pts: [[lng,lat],...] sem repetir o primeiro
    let total = 0; const n = pts.length;
    if (n < 3) return 0;
    for (let i = 0; i < n; i++) {
      const p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      total += (rad(p3[0]) - rad(p1[0])) * Math.sin(rad(p2[1]));
    }
    return Math.abs((total * RAIO * RAIO) / 2);
  }
  function distancia(a, b) {
    const dLat = rad(b[1] - a[1]), dLng = rad(b[0] - a[0]);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(dLng / 2) ** 2;
    return 2 * RAIO * Math.asin(Math.sqrt(h));
  }
  function medirPoligono(pts) {
    if (pts.length < 2) return { area: 0, perimetro: pts.length ? 0 : 0 };
    const anel = pts.concat([pts[0]]);
    let area, perimetro = 0;
    if (window.turf && pts.length >= 3) {
      area = turf.area(turf.polygon([anel]));
      perimetro = turf.length(turf.lineString(anel), { units: "kilometers" }) * 1000;
    } else {
      area = areaGeodesica(pts);
      for (let i = 0; i < anel.length - 1; i++) perimetro += distancia(anel[i], anel[i + 1]);
    }
    if (pts.length === 2) { area = 0; perimetro = distancia(pts[0], pts[1]); }
    return { area, perimetro };
  }

  /* =================================================================
     B) MAPA
     ================================================================= */
  const mapa = (function () {
    let map = null, camada = null, desenho = null, verts = [], marcadorLocal = null;
    const dica = $("#mapa-dica");
    const btnUsar = $("#mapa-usar"), btnWhats = $("#mapa-whats"), btnDesenhar = $("#mapa-desenhar");

    function atualizar(latlngs) {
      verts = (latlngs || []).map((p) => [p.lng, p.lat]);
      const { area, perimetro } = medirPoligono(verts);
      const temArea = verts.length >= 3 && area > 0;
      $("#m-area-m2").textContent = temArea ? `${fmt(area, 0)} m²` : "—";
      $("#m-area-ha").textContent = temArea ? `${fmt(area / 10000, 4)} ha` : "—";
      $("#m-area-mg").textContent = temArea ? fmt(area / CFG.unidades.alqMG.m2, 4) : "—";
      $("#m-area-sp").textContent = temArea ? fmt(area / CFG.unidades.alqSP.m2, 4) : "—";
      $("#m-perimetro").textContent = verts.length >= 2 ? `${fmt(perimetro, 1)} m` : "—";
      $("#m-vertices").textContent = verts.length ? String(verts.length) : "—";
      btnUsar.disabled = btnWhats.disabled = !temArea || !!desenho;
      return { area, perimetro };
    }

    function iniciar() {
      if (map) { setTimeout(() => map.invalidateSize(), 50); return; }
      if (!window.L) {
        $("#mapa").innerHTML = `<div class="mapa-fallback"><p>O mapa não carregou (sem conexão com o servidor de mapas).<br>Use o <b>Conversor</b> ou informe a área direto no <b>Orçamento</b>.</p></div>`;
        dica.hidden = true;
        return;
      }
      // compatibilidade Leaflet.draw 1.0.4 × Leaflet 1.9 (evita aviso de função depreciada)
      if (L.LineUtil && L.LineUtil.isFlat) { L.LineUtil._flat = L.LineUtil.isFlat; if (L.Polyline) L.Polyline._flat = L.LineUtil.isFlat; }
      // no toque, o Leaflet 1.9 já gera o clique: o tratador de toque do Leaflet.draw duplicava o evento e apagava o 1º canto ao fechar
      if (L.Draw && L.Draw.Polyline) L.Draw.Polyline.prototype._onTouch = L.Util.falseFn;
      const { lat, lng } = CFG.empresa.sede;
      map = L.map("mapa", { zoomControl: true, tap: true }).setView([lat, lng], 15);
      const satelite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 19, attribution: "Imagens &copy; Esri, Maxar, Earthstar Geographics e comunidade GIS"
      });
      const rotulos = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "&copy; Esri" });
      const ruas = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; colaboradores do OpenStreetMap" });
      const sat = L.layerGroup([satelite, rotulos]).addTo(map);
      L.control.layers({ "Satélite": sat, "Ruas (OpenStreetMap)": ruas }, null, { position: "topright" }).addTo(map);
      L.control.scale({ imperial: false }).addTo(map);
      camada = L.featureGroup().addTo(map);

      if (!L.Draw) { btnDesenhar.disabled = true; dica.textContent = "A ferramenta de desenho não carregou. Recarregue a página."; return; }
      // textos em português
      const t = L.drawLocal.draw.handlers.polygon.tooltip;
      t.start = "Toque para marcar o primeiro canto do terreno.";
      t.cont = "Toque no próximo canto.";
      t.end = "Toque no primeiro ponto para fechar o terreno.";
      L.drawLocal.draw.handlers.polyline.error = "<strong>Erro:</strong> as bordas não podem se cruzar.";

      map.on("draw:drawvertex", (e) => {
        const lls = []; e.layers.eachLayer((m) => lls.push(m.getLatLng()));
        atualizar(lls);
        dica.innerHTML = lls.length < 3 ? `Marque pelo menos 3 cantos. (${lls.length} marcado${lls.length === 1 ? "" : "s"})` : "Toque no <b>primeiro ponto</b> para fechar o terreno.";
      });
      map.on(L.Draw.Event.CREATED, (e) => {
        desenho = null; btnDesenhar.classList.remove("ativo");
        camada.clearLayers();
        const layer = e.layer;
        layer.setStyle({ color: "#ff7a1a", weight: 3, fillColor: "#ff7a1a", fillOpacity: 0.22 });
        camada.addLayer(layer);
        if (layer.editing) {
          layer.editing.enable();
          layer.on("edit editdrag", () => atualizar(layer.getLatLngs()[0]));
        }
        atualizar(layer.getLatLngs()[0]);
        dica.innerHTML = "Pronto! Arraste os pontos para ajustar. Os quadrados do meio criam novos cantos.";
        btnDesenhar.innerHTML = `${icone("desenhar")}Desenhar de novo`;
      });
      map.on(L.Draw.Event.DRAWSTOP, () => { if (desenho) { desenho = null; btnDesenhar.classList.remove("ativo"); atualizar(camada.getLayers()[0] ? camada.getLayers()[0].getLatLngs()[0] : []); } });
      setTimeout(() => map.invalidateSize(), 60);
    }

    function comecar() {
      iniciar();
      if (!map || !L.Draw) return;
      if (desenho) { desenho.disable(); return; }
      camada.clearLayers(); atualizar([]);
      desenho = new L.Draw.Polygon(map, {
        allowIntersection: false, showArea: false, showLength: false,
        shapeOptions: { color: "#ff7a1a", weight: 3, fillOpacity: 0.2 },
        icon: new L.DivIcon({ iconSize: new L.Point(14, 14), className: "leaflet-div-icon leaflet-editing-icon" }),
        touchIcon: new L.DivIcon({ iconSize: new L.Point(22, 22), className: "leaflet-div-icon leaflet-editing-icon leaflet-touch-icon" })
      });
      desenho.enable();
      btnDesenhar.classList.add("ativo");
      btnDesenhar.innerHTML = `${icone("fechar")}Cancelar desenho`;
      dica.innerHTML = "Toque no mapa para marcar o <b>primeiro canto</b> do terreno.";
    }

    btnDesenhar.addEventListener("click", () => {
      comecar();
      if (!desenho) btnDesenhar.innerHTML = `${icone("desenhar")}Começar a desenhar`;
    });
    $("#mapa-limpar").addEventListener("click", () => {
      if (desenho) desenho.disable();
      if (camada) camada.clearLayers();
      atualizar([]);
      btnDesenhar.innerHTML = `${icone("desenhar")}Começar a desenhar`;
      dica.innerHTML = "Toque em <b>Começar a desenhar</b> e marque os cantos do terreno.";
    });

    // busca de endereço (Nominatim)
    const resultados = $("#busca-resultados");
    $("#busca-endereco").addEventListener("submit", async (e) => {
      e.preventDefault();
      iniciar();
      const q = $("#busca-input").value.trim();
      if (q.length < 3) { resultados.hidden = false; resultados.innerHTML = "<p>Digite pelo menos 3 letras.</p>"; return; }
      resultados.hidden = false; resultados.innerHTML = "<p>Buscando…</p>";
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=br&accept-language=pt-BR&q=${encodeURIComponent(q)}`;
        const resp = await fetch(url, { headers: { Accept: "application/json" } });
        if (!resp.ok) throw new Error(resp.status);
        const dados = await resp.json();
        if (!dados.length) { resultados.innerHTML = "<p>Nenhum lugar encontrado. Tente incluir a cidade, ex.: “Rua X, Teófilo Otoni”.</p>"; return; }
        resultados.innerHTML = dados.map((d, i) => `<button type="button" role="option" data-i="${i}">${esc(d.display_name)}</button>`).join("");
        resultados.onclick = (ev) => {
          const b = ev.target.closest("button"); if (!b || !map) return;
          const d = dados[+b.dataset.i];
          if (d.boundingbox) { const bb = d.boundingbox.map(Number); map.fitBounds([[bb[0], bb[2]], [bb[1], bb[3]]], { maxZoom: 18 }); }
          else map.setView([+d.lat, +d.lon], 17);
          resultados.hidden = true;
        };
        $("button", resultados).focus();
      } catch (err) {
        resultados.innerHTML = "<p>A busca está indisponível agora. Navegue pelo mapa ou use sua localização.</p>";
      }
    });
    document.addEventListener("click", (e) => { if (!e.target.closest(".mapa-ferramenta__controles")) resultados.hidden = true; });

    $("#mapa-localizacao").addEventListener("click", () => {
      iniciar();
      if (!map) return;
      if (!navigator.geolocation) { toast("Seu navegador não informa a localização."); return; }
      toast("Buscando sua localização…");
      navigator.geolocation.getCurrentPosition((p) => {
        const ll = [p.coords.latitude, p.coords.longitude];
        map.setView(ll, 18);
        if (marcadorLocal) marcadorLocal.remove();
        marcadorLocal = L.circleMarker(ll, { radius: 8, color: "#fff", weight: 3, fillColor: "#1f8fff", fillOpacity: 1 }).addTo(map).bindPopup("Você está aqui").openPopup();
      }, (err) => {
        toast(err.code === 1 ? "Permissão de localização negada." : "Não foi possível obter a localização.");
      }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
    });

    btnUsar.addEventListener("click", () => {
      const { area } = medirPoligono(verts);
      if (!area) return;
      abrirFerramenta("orcamento", { areaM2: area });
      toast(`Área de ${fmt(area, 0)} m² levada para o orçamento.`);
    });
    btnWhats.addEventListener("click", () => {
      const { area, perimetro } = medirPoligono(verts);
      if (!area) return;
      const cLat = verts.reduce((s, p) => s + p[1], 0) / verts.length, cLng = verts.reduce((s, p) => s + p[0], 0) / verts.length;
      const msg = [
        "*Meu terreno desenhado no mapa — GeoMarco*", "",
        `*Área aproximada:* ${fmt(area, 0)} m²`,
        `*Hectares:* ${fmt(area / 10000, 4)} ha`,
        `*Alqueire mineiro:* ${fmt(area / 48400, 4)}`,
        `*Alqueire paulista:* ${fmt(area / 24200, 4)}`,
        `*Perímetro:* ${fmt(perimetro, 1)} m`,
        `*Vértices:* ${verts.length}`, "",
        "*Coordenadas dos vértices (lat, long):*",
        ...verts.map((p, i) => `${i + 1}. ${p[1].toFixed(6)}, ${p[0].toFixed(6)}`), "",
        `*Centro no Google Maps:* https://www.google.com/maps?q=${cLat.toFixed(6)},${cLng.toFixed(6)}`, "",
        "_Medida aproximada por satélite. A medição oficial é feita em campo com GNSS/estação total._"
      ].join("\n");
      abrirWhats(msg);
    });
    ganchosAba.mapa = iniciar;
    return { atualizar };
  })();

  /* =================================================================
     C) ORÇAMENTO
     ================================================================= */
  function calcularOrcamento(e) {
    const O = CFG.orcamento;
    const s = servPorId[e.servico];
    const un = CFG.unidades[e.unidade] || CFG.unidades.m2;
    if (!s || !(e.area > 0)) return { ok: false };
    const m2 = e.area * un.m2, ha = m2 / 10000;
    const linhas = [];
    const c = s.cobranca;
    let base;
    if (c.tipo === "m2") {
      linhas.push(["Valor base do serviço", c.fixo]);
      linhas.push([`Área: ${fmt(m2, 2)} m² × ${moedaCent(c.taxa)}`, c.taxa * m2]);
      base = c.fixo + c.taxa * m2;
    } else if (c.tipo === "ha") {
      linhas.push(["Valor base do serviço", c.fixo]);
      linhas.push([`Área: ${fmt(ha, 4)} ha × ${moedaCent(c.taxa)}`, c.taxa * ha]);
      base = c.fixo + c.taxa * ha;
    } else {
      const v = c.taxa * m2;
      linhas.push([`Área construída: ${fmt(m2, 2)} m² × ${moedaCent(c.taxa)}`, v]);
      base = Math.max(v, c.minimo);
      if (v < c.minimo) linhas.push([`Ajuste ao mínimo do serviço (${moeda(c.minimo)})`, c.minimo - v]);
    }
    const rel = O.relevo.find((x) => x.id === e.relevo) || O.relevo[0];
    const veg = O.vegetacao.find((x) => x.id === e.vegetacao) || O.vegetacao[0];
    const addRel = base * (rel.fator - 1);
    if (rel.fator !== 1) linhas.push([`Relevo ${rel.nome.toLowerCase()} (×${fmt(rel.fator, 2)})`, addRel]);
    const addVeg = base * rel.fator * (veg.fator - 1);
    if (veg.fator !== 1) linhas.push([`Vegetação: ${veg.nome.toLowerCase()} (×${fmt(veg.fator, 2)})`, addVeg]);
    const servico = base * rel.fator * veg.fator;
    let urg = 0;
    if (e.urgencia === "urgente") { urg = servico * O.urgencia.acrescimo; linhas.push([`Urgência (+${fmt(O.urgencia.acrescimo * 100, 0)}%)`, urg]); }
    const km = Math.max(0, +e.km || 0);
    const kmCobrado = Math.max(0, km - O.deslocamento.kmIsento) * (O.deslocamento.idaEVolta ? 2 : 1);
    const desloc = kmCobrado * O.deslocamento.valorKm;
    linhas.push([km <= O.deslocamento.kmIsento ? `Deslocamento (${fmt(km, 0)} km — isento até ${O.deslocamento.kmIsento} km)` : `Deslocamento: ${fmt(kmCobrado, 0)} km (ida e volta) × ${moedaCent(O.deslocamento.valorKm)}`, desloc]);
    let extras = 0;
    (e.extras || []).forEach((id) => { const x = O.extras.find((k) => k.id === id); if (x) { extras += x.valor; linhas.push([x.nome, x.valor]); } });
    let total = servico + urg + desloc + extras;
    if (total < O.pedidoMinimo) { linhas.push([`Ajuste ao pedido mínimo (${moeda(O.pedidoMinimo)})`, O.pedidoMinimo - total]); total = O.pedidoMinimo; }
    let prazo = s.prazo.slice();
    if (e.urgencia === "urgente") prazo = prazo.map((d) => Math.max(1, Math.round(d * (1 - O.urgencia.reducaoPrazo))));
    return { ok: true, servico: s, m2, ha, linhas, total, min: total * (1 - O.faixa.menos), max: total * (1 + O.faixa.mais), prazo, relevo: rel, vegetacao: veg };
  }

  const orc = (function () {
    const form = $("#orc-form");
    const selServ = $("#orc-servico"), inpArea = $("#orc-area"), selUn = $("#orc-unidade");
    const etapas = $$(".orc__etapa", form), passos = $$(".orc__passos li", form);
    const btnAv = $("#orc-avancar"), btnVo = $("#orc-voltar");
    const resBox = $("#orc-resultado");
    let etapa = 1, ultimo = null;

    selServ.innerHTML = opcoesServico(true);
    selUn.innerHTML = Object.entries(CFG.unidades).map(([k, u]) => `<option value="${k}">${u.nome}</option>`).join("");
    const ov = (grupo, item, svg) => `<label><input type="radio" name="${grupo}" value="${item.id}" ${item.fator === 1 ? "checked" : ""}><span class="ov">${svg}<b>${item.nome}</b><small>×${fmt(item.fator, 2)}</small></span></label>`;
    const relevoSvg = { plano: '<svg viewBox="0 0 110 44"><path d="M0 34h110" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M0 34h110v10H0z" fill="currentColor" opacity=".15"/></svg>',
      ondulado: '<svg viewBox="0 0 110 44"><path d="M0 34c14-12 26-12 38 0s26 10 38-4 24-8 34 0" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M0 34c14-12 26-12 38 0s26 10 38-4 24-8 34 0V44H0z" fill="currentColor" opacity=".15"/></svg>',
      acidentado: '<svg viewBox="0 0 110 44"><path d="M0 40 18 22l10 8 20-26 16 20 10-8 20 22 16-4" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linejoin="round"/><path d="M0 40 18 22l10 8 20-26 16 20 10-8 20 22 16-4V44H0z" fill="currentColor" opacity=".15"/></svg>' };
    const vegSvg = { limpo: '<svg viewBox="0 0 110 44"><path d="M0 36h110" stroke="currentColor" stroke-width="2.5"/><circle cx="80" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
      pasto: '<svg viewBox="0 0 110 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M0 36h110"/>' + Array.from({ length: 10 }, (_, i) => `<path d="M${6 + i * 11} 36l-3-8M${6 + i * 11} 36l3-9M${6 + i * 11} 36v-10"/>`).join("") + "</svg>",
      mata: '<svg viewBox="0 0 110 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M0 40h110"/>' + [8, 30, 52, 74, 96].map((x, i) => `<path d="M${x} 40V${30 - (i % 2) * 6}"/><path d="M${x - 9} ${32 - (i % 2) * 6}l9-${24 - (i % 2) * 4} 9 ${24 - (i % 2) * 4}z"/>`).join("") + "</svg>" };
    $("#orc-relevo").innerHTML = CFG.orcamento.relevo.map((r) => ov("relevo", r, relevoSvg[r.id] || "")).join("");
    $("#orc-vegetacao").innerHTML = CFG.orcamento.vegetacao.map((r) => ov("vegetacao", r, vegSvg[r.id] || "")).join("");
    $("#orc-extras").innerHTML = CFG.orcamento.extras.map((x) => `<label><input type="checkbox" name="extras" value="${x.id}"><span>${x.nome}</span><b>+${moeda(x.valor)}</b></label>`).join("");

    const km = $("#orc-km"), kmNum = $("#orc-km-num");
    km.addEventListener("input", () => { kmNum.value = km.value; recalc(); });
    kmNum.addEventListener("input", () => { const v = Math.max(0, Math.min(2000, +kmNum.value || 0)); km.value = Math.min(400, v); recalc(); });

    function estado() {
      const fd = new FormData(form);
      return {
        servico: selServ.value, area: lerNumero(inpArea.value), unidade: selUn.value,
        tipo: fd.get("tipo"), relevo: fd.get("relevo"), vegetacao: fd.get("vegetacao"),
        km: Math.max(0, +kmNum.value || 0), urgencia: fd.get("urgencia"), extras: fd.getAll("extras"),
        nome: $("#orc-nome").value.trim(), cidade: $("#orc-cidade").value.trim(), whats: $("#orc-whats").value.trim()
      };
    }

    function dicaArea() {
      const s = servPorId[selServ.value];
      $("#orc-area-rotulo").textContent = s ? s.unidadeArea.charAt(0).toUpperCase() + s.unidadeArea.slice(1) : "Área";
      const e = estado(), u = CFG.unidades[e.unidade];
      $("#orc-area-dica").textContent = e.area > 0 ? `= ${fmt(e.area * u.m2, 2)} m² · ${fmt((e.area * u.m2) / 10000, 4)} ha` : "";
      if (s && (s.id === "rural" || s.id === "georreferenciamento")) form.querySelector('input[name="tipo"][value="rural"]').checked = true;
    }

    function recalc() {
      dicaArea();
      const r = calcularOrcamento(estado());
      ultimo = r; orcOk = !!r.ok;
      const tb = $("#orc-tabela tbody");
      if (!r.ok) {
        $("#orc-faixa").textContent = "—";
        $("#orc-prazo").textContent = "Escolha o serviço e informe a área para ver a estimativa.";
        tb.innerHTML = "";
        $("#barra-orc-valor").textContent = "—";
        atualizarBarraOrc();
        return;
      }
      const faixa = `${moeda(r.min)} a ${moeda(r.max)}`;
      if ($("#orc-faixa").textContent !== faixa) { resBox.classList.remove("pulsa"); void resBox.offsetWidth; resBox.classList.add("pulsa"); }
      $("#orc-faixa").textContent = faixa;
      $("#orc-prazo").textContent = `Prazo estimado: ${r.prazo[0]} a ${r.prazo[1]} dias úteis${estado().urgencia === "urgente" ? " (urgente)" : ""}`;
      tb.innerHTML = r.linhas.map(([t, v]) => `<tr><td>${esc(t)}</td><td>${v ? "+ " + moedaCent(v) : "R$ 0,00"}</td></tr>`).join("") +
        `<tr class="total"><td>Valor de referência</td><td>${moedaCent(r.total)}</td></tr>`;
      $("#barra-orc-valor").textContent = faixa;
      atualizarBarraOrc();
    }
    form.addEventListener("input", recalc);
    form.addEventListener("change", recalc);

    function validarEtapa(n, mostrar = true) {
      let ok = true;
      const chk = (inp, cond, msg) => { if (!cond) ok = false; if (mostrar) marcarErro(inp, cond ? "" : msg); };
      if (n === 1) {
        chk(selServ, !!selServ.value, "Escolha um serviço.");
        const a = lerNumero(inpArea.value);
        chk(inpArea, a > 0, inpArea.value.trim() === "" ? "Informe a área." : "Digite um número maior que zero (ex.: 450 ou 2,5).");
      }
      if (n === 3 && mostrar) { const k = +kmNum.value; if (!(k >= 0)) { ok = false; toast("A distância precisa ser um número positivo."); } }
      if (n === 4) {
        const nome = $("#orc-nome"), cid = $("#orc-cidade"), wh = $("#orc-whats");
        chk(nome, nome.value.trim().length >= 2, "Informe seu nome.");
        chk(cid, cid.value.trim().length >= 2, "Informe a cidade do imóvel.");
        chk(wh, telValido(wh.value), wh.value.trim() ? "Use o formato (33) 99999-9999." : "Informe seu WhatsApp.");
      }
      if (!ok && mostrar) { const p = $(`.orc__etapa[data-etapa="${n}"] [aria-invalid="true"]`, form); if (p) p.focus(); }
      return ok;
    }
    $$("input, select", form).forEach((el) => el.addEventListener("blur", () => { if (el.getAttribute("aria-invalid") === "true") validarEtapa(etapa); }));

    function irPara(n) {
      etapa = n;
      etapas.forEach((f) => (f.hidden = +f.dataset.etapa !== n));
      passos.forEach((p, i) => { p.classList.toggle("ativo", i + 1 === n); p.classList.toggle("feito", i + 1 < n); });
      $(".orc__barra span", form).style.width = `${(n / 4) * 100}%`;
      $(".orc__barra", form).setAttribute("aria-valuenow", n);
      btnVo.hidden = n === 1;
      btnAv.hidden = n === 4;
      recalc();
    }
    btnAv.addEventListener("click", () => {
      if (!validarEtapa(etapa)) return;
      irPara(Math.min(4, etapa + 1));
      const leg = $(`.orc__etapa[data-etapa="${etapa}"] legend`, form);
      if (leg) { leg.setAttribute("tabindex", "-1"); leg.focus({ preventScroll: true }); }
      if (innerWidth < 981) $("#painel-orcamento").scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth" });
    });
    btnVo.addEventListener("click", () => irPara(Math.max(1, etapa - 1)));
    form.addEventListener("submit", (e) => e.preventDefault());
    form.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "checkbox" && e.target.type !== "radio") { e.preventDefault(); if (etapa < 4) btnAv.click(); } });

    function resumo(r, e) {
      const u = CFG.unidades[e.unidade];
      const extrasNomes = e.extras.map((id) => CFG.orcamento.extras.find((x) => x.id === id).nome);
      return [
        "*Pedido de orçamento — GeoMarco*", "_(site demonstrativo)_", "",
        `*Nome:* ${e.nome || "—"}`, `*WhatsApp:* ${e.whats || "—"}`, `*Cidade do imóvel:* ${e.cidade || "—"}`, "",
        `*Serviço:* ${r.servico.nome}`,
        `*Área informada:* ${fmt(e.area, 4)} (${u.nome}) = ${fmt(r.m2, 2)} m² · ${fmt(r.ha, 4)} ha`,
        `*Imóvel:* ${e.tipo === "rural" ? "Rural" : "Urbano"}`,
        `*Relevo:* ${r.relevo.nome} (×${fmt(r.relevo.fator, 2)})`,
        `*Vegetação:* ${r.vegetacao.nome} (×${fmt(r.vegetacao.fator, 2)})`,
        `*Distância da sede:* ${fmt(e.km, 0)} km`,
        `*Urgência:* ${e.urgencia === "urgente" ? "Urgente (+30%)" : "Normal"}`,
        `*Extras:* ${extrasNomes.length ? extrasNomes.join(", ") : "nenhum"}`, "",
        "*Detalhamento (exemplo):*",
        ...r.linhas.map(([t, v]) => `• ${t}: ${moedaCent(v)}`),
        `• *Valor de referência:* ${moedaCent(r.total)}`, "",
        `*Estimativa:* ${moeda(r.min)} a ${moeda(r.max)}`,
        `*Prazo estimado:* ${r.prazo[0]} a ${r.prazo[1]} dias úteis`, "",
        "_VALORES DE EXEMPLO — estimativa ilustrativa. O valor final é definido após visita técnica._"
      ].join("\n");
    }

    $("#orc-whats-btn").addEventListener("click", () => {
      for (const n of [1, 4]) {
        if (!validarEtapa(n, false)) { irPara(n); validarEtapa(n); toast(n === 1 ? "Escolha o serviço e a área." : "Preencha seus dados para receber o orçamento."); return; }
      }
      const e = estado(), r = calcularOrcamento(e);
      abrirWhats(resumo(r, e));
    });
    $("#orc-copiar").addEventListener("click", () => {
      const e = estado(), r = calcularOrcamento(e);
      if (!r.ok) { irPara(1); validarEtapa(1); return; }
      copiar(resumo(r, e));
    });

    irPara(1);
    return {
      definirServico(id) { selServ.value = id; marcarErro(selServ, ""); recalc(); },
      definirArea(m2) {
        if (m2 >= 10000) { selUn.value = "ha"; inpArea.value = fmtFixo(m2 / 10000, 4); }
        else { selUn.value = "m2"; inpArea.value = fmtFixo(m2, 2); }
        marcarErro(inpArea, ""); recalc();
      },
      irPara, valido: () => ultimo && ultimo.ok
    };
  })();

  /* ---------- Barra fixa do orçamento no celular ---------- */
  new IntersectionObserver(([en]) => { orcVisivel = en.isIntersecting; atualizarBarraOrc(); }, { threshold: 0.05 }).observe($("#painel-orcamento").parentElement);
  function atualizarBarraOrc() {
    if (!barraOrc) return;
    const painelAberto = !$("#painel-orcamento").hidden;
    const resRect = $("#orc-resultado").getBoundingClientRect();
    const resultadoNaTela = resRect.top < innerHeight && resRect.bottom > 0;
    const mostrar = painelAberto && orcVisivel && orcOk && innerWidth <= 980 && !resultadoNaTela;
    barraOrc.hidden = false;
    barraOrc.classList.toggle("visivel", !!mostrar);
    document.body.classList.toggle("com-barra-orc", !!mostrar);
  }
  addEventListener("scroll", () => requestAnimationFrame(atualizarBarraOrc), { passive: true });
  addEventListener("resize", atualizarBarraOrc);
  $("#barra-orc-ver").addEventListener("click", () => $("#orc-resultado").scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth", block: "start" }));

  /* =================================================================
     D) CONVERSOR
     ================================================================= */
  const UNID_CONV = [
    { id: "m2", nome: "Metro quadrado", sig: "m²", m2: 1, casas: 2 },
    { id: "ha", nome: "Hectare", sig: "ha", m2: 10000, casas: 4 },
    { id: "alqMG", nome: "Alqueire mineiro", sig: "48.400 m²", m2: 48400, casas: 4 },
    { id: "alqSP", nome: "Alqueire paulista", sig: "24.200 m²", m2: 24200, casas: 4 },
    { id: "alqBA", nome: "Alqueire baiano", sig: "96.800 m²", m2: 96800, casas: 4 },
    { id: "are", nome: "Are", sig: "100 m²", m2: 100, casas: 4 },
    { id: "km2", nome: "Quilômetro quadrado", sig: "km²", m2: 1e6, casas: 6 },
    { id: "litro", nome: "Litro", sig: "605 m²", m2: 605, casas: 4 },
    { id: "acre", nome: "Acre", sig: "4.046,86 m²", m2: 4046.8564224, casas: 4 }
  ];
  function converter(valor, de) {
    const u = UNID_CONV.find((x) => x.id === de);
    const m2 = valor * u.m2;
    return Object.fromEntries(UNID_CONV.map((x) => [x.id, m2 / x.m2]));
  }
  (function () {
    const box = $("#conversor");
    box.innerHTML = UNID_CONV.map((u) => `<div class="conv-campo" data-u="${u.id}"><label for="conv-${u.id}">${u.nome}<small>${u.sig}</small></label><input id="conv-${u.id}" type="text" inputmode="decimal" autocomplete="off"></div>`).join("");
    function preencher(de, valor) {
      const r = converter(valor, de);
      UNID_CONV.forEach((u) => {
        const c = $(`[data-u="${u.id}"]`, box);
        c.classList.toggle("fonte", u.id === de);
        if (u.id === de) return;
        $("input", c).value = isFinite(r[u.id]) ? fmt(r[u.id], u.casas) : "";
      });
    }
    box.addEventListener("input", (e) => {
      const inp = e.target; const de = inp.closest(".conv-campo").dataset.u;
      const v = lerNumero(inp.value);
      if (inp.value.trim() === "") { $$("input", box).forEach((i) => { if (i !== inp) i.value = ""; }); return; }
      if (!(v >= 0)) return;
      preencher(de, v);
    });
    $("#conv-alqMG").value = "2";
    preencher("alqMG", 2);
  })();

  /* =================================================================
     E) INCLINAÇÃO
     ================================================================= */
  const CLASSES_RELEVO = [
    { ate: 3, nome: "Plano", cor: "#2fa36b", nota: "Ótimo para construir: pouca ou nenhuma terraplenagem, drenagem simples." },
    { ate: 8, nome: "Suave ondulado", cor: "#8bbf3f", nota: "Bom para obra. Pequenos cortes e aterros resolvem; atenção ao escoamento da água." },
    { ate: 20, nome: "Ondulado", cor: "#e0b42b", nota: "Exige projeto de terraplenagem, platôs ou meio-nível. Muros de arrimo podem ser necessários." },
    { ate: 45, nome: "Forte ondulado", cor: "#ff7a1a", nota: "Obra mais cara: cortes altos, arrimos, contenções e drenagem reforçada. Avalie projeto em níveis." },
    { ate: 75, nome: "Montanhoso", cor: "#e2482b", nota: "Construção muito restrita. Exige estudo geotécnico e pode haver limites legais (APP acima de 45°)." },
    { ate: Infinity, nome: "Escarpado", cor: "#9e1f2c", nota: "Praticamente inviável para construir; risco de deslizamento. Consulte a legislação ambiental." }
  ];
  function inclinacao(dist, desnivel) {
    const pct = (desnivel / dist) * 100;
    const graus = (Math.atan(Math.abs(desnivel) / dist) * 180) / Math.PI;
    const prop = desnivel === 0 ? Infinity : dist / Math.abs(desnivel);
    const classe = CLASSES_RELEVO.find((c) => Math.abs(pct) < c.ate) || CLASSES_RELEVO[CLASSES_RELEVO.length - 1];
    return { pct, graus, prop, classe };
  }
  (function () {
    const dist = $("#incl-dist"), des = $("#incl-desnivel"), c1 = $("#incl-cota1"), c2 = $("#incl-cota2");
    const svg = $("#incl-perfil");
    function modo() { return $('input[name="incl-modo"]:checked').value; }
    function calc() {
      const m = modo();
      $("[data-incl='desnivel']").hidden = m !== "desnivel";
      $("[data-incl='cotas']").hidden = m !== "cotas";
      const d = lerNumero(dist.value);
      let ok = true;
      if (!(d > 0)) { marcarErro(dist, "Informe uma distância maior que zero."); ok = false; } else marcarErro(dist, "");
      let dh;
      if (m === "desnivel") {
        dh = lerNumero(des.value);
        if (!(dh >= 0)) { marcarErro(des, "Informe o desnível (número positivo)."); ok = false; } else marcarErro(des, "");
      } else {
        const a = lerNumero(c1.value), b = lerNumero(c2.value);
        if (isNaN(a)) { marcarErro(c1, "Informe a cota inicial."); ok = false; } else marcarErro(c1, "");
        if (isNaN(b)) { marcarErro(c2, "Informe a cota final."); ok = false; } else marcarErro(c2, "");
        dh = b - a;
      }
      if (!ok) { $("#incl-pct").textContent = $("#incl-graus").textContent = $("#incl-prop").textContent = "—"; return; }
      const r = inclinacao(d, dh);
      const pctAbs = Math.abs(r.pct);
      $("#incl-pct").textContent = `${fmt(pctAbs, 2)}%`;
      $("#incl-graus").textContent = `${fmt(r.graus, 2)}°`;
      $("#incl-prop").textContent = isFinite(r.prop) ? `1:${fmt(r.prop, r.prop < 10 ? 2 : 1)}` : "—";
      const k = CLASSES_RELEVO.indexOf(r.classe);
      const box = $("#incl-classe");
      box.style.setProperty("--cor", r.classe.cor);
      box.innerHTML = `<b>${r.classe.nome}</b> <small class="mono">(${fmt(pctAbs, 1)}%)</small><p>${r.classe.nota}</p><div class="escala-classes" aria-hidden="true">${CLASSES_RELEVO.map((c, i) => `<span class="${i === k ? "ativa" : ""}" style="background:${c.cor}"></span>`).join("")}</div>`;
      // perfil: ângulo real (limitado a 60° para caber), sobe ou desce
      const ang = Math.min(r.graus, 60) * (Math.PI / 180) * (dh >= 0 ? 1 : -1);
      const x0 = 60, x1 = 540, base = 220;
      const largura = x1 - x0;
      let alt = Math.tan(ang) * largura;
      const maxAlt = 170;
      let escalaX = 1;
      if (Math.abs(alt) > maxAlt) { escalaX = maxAlt / Math.abs(alt); alt = Math.sign(alt) * maxAlt; }
      const xf = x0 + largura * escalaX;
      const y0 = dh >= 0 ? base : base - Math.abs(alt), y1 = dh >= 0 ? base - Math.abs(alt) : base;
      const arco = 34;
      svg.innerHTML = `
        <defs><linearGradient id="terra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b8f4e"/><stop offset=".12" stop-color="#8a6a43"/><stop offset="1" stop-color="#5a4330"/></linearGradient></defs>
        <path d="M${x0} ${y0} L${xf} ${y1} L${xf} 260 L${x0} 260 Z" fill="url(#terra)"/>
        <path d="M${x0} ${y0} L${xf} ${y1}" stroke="#2f5a2a" stroke-width="4" stroke-linecap="round"/>
        <path d="M${x0} ${Math.max(y0, y1)} H${xf}" stroke="currentColor" stroke-dasharray="6 6" stroke-width="1.5" opacity=".55" style="color:var(--texto)"/>
        <path d="M${dh >= 0 ? xf : x0} ${Math.min(y0, y1)} V${Math.max(y0, y1)}" stroke="#ff7a1a" stroke-width="2" stroke-dasharray="4 4"/>
        ${Math.abs(dh) > 0 ? `<path d="M${dh >= 0 ? x0 + arco : xf - arco} ${Math.max(y0, y1)} A${arco} ${arco} 0 0 ${dh >= 0 ? 0 : 1} ${dh >= 0 ? x0 + arco * Math.cos(Math.abs(ang)) : xf - arco * Math.cos(Math.abs(ang))} ${Math.max(y0, y1) - arco * Math.sin(Math.abs(ang))}" fill="none" stroke="#ff7a1a" stroke-width="2"/>` : ""}
        <circle cx="${x0}" cy="${y0}" r="6" fill="#ff7a1a" stroke="#fff" stroke-width="2"/><circle cx="${xf}" cy="${y1}" r="6" fill="#ff7a1a" stroke="#fff" stroke-width="2"/>
        <text x="${(x0 + xf) / 2}" y="${Math.max(y0, y1) + 22}" text-anchor="middle">${fmt(d, 1)} m</text>
        <text x="${dh >= 0 ? xf + 10 : x0 - 10}" y="${(y0 + y1) / 2}" text-anchor="${dh >= 0 ? "start" : "end"}">${fmt(Math.abs(dh), 2)} m</text>
        <text x="${dh >= 0 ? x0 + arco + 8 : xf - arco - 8}" y="${Math.max(y0, y1) - 8}" text-anchor="${dh >= 0 ? "start" : "end"}" fill="#ff7a1a">${fmt(r.graus, 1)}°</text>
        ${r.graus > 60 ? `<text x="300" y="24" text-anchor="middle">desenho limitado a 60°</text>` : ""}`;
    }
    $(".incl").addEventListener("input", calc);
    $(".incl").addEventListener("change", calc);
    calc();
  })();

  /* =================================================================
     F) DOCUMENTOS
     ================================================================= */
  (function () {
    const CHAVE = "geomarco-docs-v1";
    const sel = $("#docs-servico"), lista = $("#docs-lista");
    sel.innerHTML = opcoesServico(false);
    let marcados = armazenamento.ler(CHAVE, {});
    const itens = (id) => (CFG.documentos[id] || []).map((t) => ({ t, p: false })).concat(CFG.documentos._pessoais.map((t) => ({ t, p: true })));
    function render() {
      const id = sel.value, its = itens(id), m = new Set(marcados[id] || []);
      lista.innerHTML = its.map((it, i) => `<li class="${it.p ? "pessoal" : ""}"><label><input type="checkbox" data-i="${i}" ${m.has(i) ? "checked" : ""}><span class="docs__check">${icone("check")}</span><span>${esc(it.t)}</span></label></li>`).join("");
      contar();
    }
    function contar() {
      const id = sel.value, total = itens(id).length, n = (marcados[id] || []).length;
      $("#docs-contagem").textContent = `${n} de ${total} prontos`;
      $(".docs__barra span").style.width = `${total ? (n / total) * 100 : 0}%`;
    }
    lista.addEventListener("change", (e) => {
      const id = sel.value;
      marcados[id] = $$("input:checked", lista).map((i) => +i.dataset.i);
      armazenamento.gravar(CHAVE, marcados);
      contar();
    });
    sel.addEventListener("change", render);
    $("#docs-limpar").addEventListener("click", () => { marcados[sel.value] = []; armazenamento.gravar(CHAVE, marcados); render(); });
    $("#docs-whats").addEventListener("click", () => {
      const id = sel.value, its = itens(id), m = new Set(marcados[id] || []);
      const msg = [`*Checklist de documentos — ${servPorId[id].nome}*`, `_${m.size} de ${its.length} prontos_`, "",
        ...its.map((it, i) => `${m.has(i) ? "[x]" : "[ ]"} ${it.t}`), "", "Pode me ajudar com os itens que faltam?"].join("\n");
      abrirWhats(msg);
    });
    ganchosAba.documentos = () => { marcados = armazenamento.ler(CHAVE, marcados); };
    render();
  })();

  /* =================================================================
     G) VISITA TÉCNICA
     ================================================================= */
  (function () {
    const cal = $("#cal");
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    const fim = new Date(hoje); fim.setDate(fim.getDate() + 30);
    let escolhida = null;
    const chaveData = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const dataLonga = (d) => d.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long", year: "numeric" });

    function render() {
      const ini = new Date(hoje); ini.setDate(ini.getDate() - ini.getDay());
      const mesTxt = (d) => { const m = d.toLocaleDateString("pt-BR", { month: "long" }); return m.charAt(0).toUpperCase() + m.slice(1) + " de " + d.getFullYear(); };
      let html = `<div class="cal__cabeca"><span>${mesTxt(hoje)}${fim.getMonth() !== hoje.getMonth() ? " – " + mesTxt(fim) : ""}</span></div><div class="cal__grade">`;
      html += ["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => `<span class="cal__dow" aria-hidden="true" title="${["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"][i]}">${d}</span>`).join("");
      const d = new Date(ini);
      while (d <= fim || d.getDay() !== 0) {
        if (d > fim) { html += `<span class="cal__vazio"></span>`; }
        else {
          const passado = d < hoje, domingo = d.getDay() === 0;
          const k = chaveData(d);
          const mesAbrev = d.getDate() === 1 || +d === +ini ? `<small>${d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "")}</small>` : "";
          html += `<button type="button" class="cal__dia ${+d === +hoje ? "hoje" : ""}" data-d="${k}" aria-pressed="${escolhida === k}" ${passado || domingo ? "disabled" : ""} aria-label="${dataLonga(d)}${domingo ? " (fechado)" : passado ? " (data passada)" : ""}">${d.getDate()}${mesAbrev}</button>`;
        }
        d.setDate(d.getDate() + 1);
        if (d > fim && d.getDay() === 0) break;
      }
      html += `</div><p class="cal__legenda">Domingos e datas passadas indisponíveis. Contorno verde = hoje.</p>`;
      cal.innerHTML = html;
    }
    cal.addEventListener("click", (e) => {
      const b = e.target.closest(".cal__dia"); if (!b || b.disabled) return;
      escolhida = b.dataset.d; $("#cal-erro").textContent = "";
      $$(".cal__dia", cal).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      resumo(false);
    });
    $("#vis-servico").innerHTML = opcoesServico(true);

    function dados() {
      const [y, m, d] = (escolhida || "").split("-").map(Number);
      return {
        data: escolhida ? new Date(y, m - 1, d) : null,
        periodo: $('input[name="periodo"]:checked').value,
        servico: servPorId[$("#vis-servico").value],
        endereco: $("#vis-endereco").value.trim(), nome: $("#vis-nome").value.trim(),
        whats: $("#vis-whats").value.trim(), obs: $("#vis-obs").value.trim()
      };
    }
    function resumo(forcar) {
      const x = dados(), box = $("#visita-resumo");
      if (!x.data && !forcar) { box.hidden = true; return; }
      box.hidden = false;
      box.innerHTML = `<h4>Confira o agendamento</h4><dl>
        <div><dt>Data</dt><dd>${x.data ? esc(dataLonga(x.data)) : "—"}</dd></div>
        <div><dt>Período</dt><dd>${esc(x.periodo)}</dd></div>
        <div><dt>Serviço</dt><dd>${x.servico ? esc(x.servico.nome) : "—"}</dd></div>
        <div><dt>Local</dt><dd>${esc(x.endereco || "—")}</dd></div>
        <div><dt>Contato</dt><dd>${esc([x.nome, x.whats].filter(Boolean).join(" · ") || "—")}</dd></div>
      </dl>`;
    }
    $("#visita-form").addEventListener("input", () => resumo(false));
    $("#visita-form").addEventListener("change", () => resumo(false));
    $("#visita-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const x = dados(); let ok = true;
      if (!x.data) { $("#cal-erro").textContent = "Escolha uma data no calendário."; ok = false; }
      const v = (inp, cond, msg) => { marcarErro(inp, cond ? "" : msg); if (!cond) ok = false; };
      v($("#vis-servico"), !!x.servico, "Escolha o serviço.");
      v($("#vis-endereco"), x.endereco.length >= 5, "Informe o endereço ou um ponto de referência.");
      v($("#vis-nome"), x.nome.length >= 2, "Informe seu nome.");
      v($("#vis-whats"), telValido(x.whats), x.whats ? "Use o formato (33) 99999-9999." : "Informe seu WhatsApp.");
      resumo(true);
      if (!ok) { const p = $("#visita-form [aria-invalid='true']"); if (p) p.focus(); else cal.scrollIntoView({ block: "center" }); return; }
      const msg = ["*Agendamento de visita técnica — GeoMarco*", "",
        `*Data:* ${dataLonga(x.data)}`, `*Período:* ${x.periodo}`, `*Serviço:* ${x.servico.nome}`,
        `*Endereço / referência:* ${x.endereco}`, `*Nome:* ${x.nome}`, `*WhatsApp:* ${x.whats}`,
        `*Observação:* ${x.obs || "—"}`, "", "Aguardo a confirmação do horário."].join("\n");
      abrirWhats(msg);
    });
    render();
  })();

  /* =================================================================
     H) PROTOCOLO
     ================================================================= */
  (function () {
    const ETAPAS = CFG.etapas.map((e) => e.nome);
    const codigos = Object.keys(CFG.protocolos);
    $("#prot-codigos").innerHTML = codigos.map((c) => `<button type="button" data-c="${c}">${c}</button>`).join(" ");
    const norm = (s) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
    const emDias = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
    const dataCurta = (d) => d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
    function consultar(txt) {
      const inp = $("#prot-codigo"), out = $("#prot-resultado");
      const cod = codigos.find((c) => norm(c) === norm(txt));
      if (!txt.trim()) { marcarErro(inp, "Digite o código do serviço."); out.innerHTML = ""; return; }
      marcarErro(inp, "");
      if (!cod) {
        out.innerHTML = `<div class="prot-vazio">${icone("busca")}<p><b>Não encontramos o protocolo “${esc(txt.trim())}”.</b><br>Confira se digitou igual ao recibo (ex.: GEO-2026-001) ou fale com a gente no WhatsApp.</p></div>`;
        return;
      }
      const p = CFG.protocolos[cod], s = servPorId[p.servico], entrega = emDias(p.diasEntrega);
      const concluido = p.etapaAtual >= ETAPAS.length - 1 && p.diasEntrega <= 0;
      out.innerHTML = `<article class="prot-card">
        <div class="prot-card__topo"><div><p class="mono">${cod}</p><h4>${esc(s.nome)}</h4><p>${esc(p.cliente)} · ${esc(p.local)}</p></div>
        <div class="prot-card__entrega"><p>${concluido ? "Entregue em" : "Entrega prevista"}</p><b>${dataCurta(entrega)}</b></div></div>
        <ol class="prot-etapas" aria-label="Etapas do serviço">${ETAPAS.map((e, i) => `<li class="${i < p.etapaAtual || concluido ? "feita" : i === p.etapaAtual ? "atual" : ""}" ${i === p.etapaAtual ? 'aria-current="step"' : ""}>${e}</li>`).join("")}</ol>
        <div class="prot-atualizacoes"><h5>Últimas atualizações</h5><ul>${p.atualizacoes.map((a) => `<li><time>${dataCurta(emDias(a.dias))}</time>${esc(a.texto)}</li>`).join("")}</ul></div>
      </article>`;
    }
    $("#protocolo-form").addEventListener("submit", (e) => { e.preventDefault(); consultar($("#prot-codigo").value); });
    $("#prot-codigos").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { $("#prot-codigo").value = b.dataset.c; consultar(b.dataset.c); } });
  })();

  /* =================================================================
     COMO FUNCIONA, PORTFÓLIO, FAQ, CONTATO
     ================================================================= */
  const iconesEtapa = ["whatsapp", "local", "estacao", "documento", "marco"];
  $("#linha-tempo").innerHTML = CFG.etapas.map((e, i) => `<li class="reveal" style="transition-delay:${i * 90}ms"><span class="linha-tempo__marco">${icone(iconesEtapa[i] || "marco")}</span><h3>${esc(e.nome)}</h3><span class="prazo">${esc(e.prazo)}</span><p>${esc(e.texto)}</p></li>`).join("");

  function artePortfolio(tipo, semente) {
    let h = semente * 9301 + 49297;
    const rnd = () => ((h = (h * 9301 + 49297) % 233280) / 233280);
    const L = "#14352a", O = "#ff7a1a";
    const grade = Array.from({ length: 9 }, (_, i) => `<path d="M${i * 50} 0V300M0 ${i * 40}H400" />`).join("");
    let corpo = "";
    if (tipo === "curvas" || tipo === "drone") {
      const cx = 140 + rnd() * 120, cy = 110 + rnd() * 80;
      for (let i = 1; i <= 16; i++) {
        let d = ""; const r = i * 15;
        for (let a = 0; a <= 48; a++) { const t = (a / 48) * Math.PI * 2; const rr = r * (1 + 0.15 * Math.sin(t * 3 + i * 0.4) + 0.05 * Math.cos(t * 6)); d += `${a ? "L" : "M"}${(cx + Math.cos(t) * rr * 1.3).toFixed(1)} ${(cy + Math.sin(t) * rr).toFixed(1)}`; }
        corpo += `<path d="${d}Z" stroke="${i % 5 === 0 ? O : L}" stroke-opacity="${i % 5 === 0 ? 0.9 : 0.35}" stroke-width="${i % 5 === 0 ? 1.8 : 1}" fill="none"/>`;
      }
      if (tipo === "drone") {
        corpo += Array.from({ length: 7 }, (_, i) => `<path d="M${40 + i * 50} 30V270" stroke="${O}" stroke-dasharray="6 6" stroke-width="1.4"/>`).join("");
        corpo += `<g transform="translate(240 120)" stroke="${L}" stroke-width="2" fill="#fff"><rect x="-12" y="-8" width="24" height="16" rx="4"/><path d="M-12-6-24-18M12-6l12-12M-12 6-24 18M12 6l12 12" fill="none"/><circle cx="-26" cy="-20" r="7" fill="none"/><circle cx="26" cy="-20" r="7" fill="none"/><circle cx="-26" cy="20" r="7" fill="none"/><circle cx="26" cy="20" r="7" fill="none"/></g>`;
      } else corpo += `<path d="M60 250 L120 70 L320 50 L350 230 Z" fill="${O}" fill-opacity=".08" stroke="${O}" stroke-width="2.2"/>`;
    } else if (tipo === "georef") {
      const pts = [[50, 70], [150, 40], [270, 60], [355, 120], [330, 250], [190, 270], [70, 220]].map(([x, y]) => [x + rnd() * 10, y + rnd() * 10]);
      corpo += `<path d="M${pts.map((p) => p.join(" ")).join(" L")} Z" fill="${O}" fill-opacity=".1" stroke="${O}" stroke-width="2.4"/>`;
      corpo += `<path d="M20 160 C100 140 160 190 250 160 S380 150 400 170" stroke="#3b82c4" stroke-width="3" fill="none" opacity=".7"/>`;
      corpo += pts.map((p, i) => `<g><rect x="${p[0] - 5}" y="${p[1] - 5}" width="10" height="10" fill="#fff" stroke="${L}" stroke-width="2"/><text x="${p[0] + 9}" y="${p[1] - 7}" font-family="monospace" font-size="10" fill="${L}">M-${String(i + 1).padStart(2, "0")}</text></g>`).join("");
    } else if (tipo === "lotes" || tipo === "lote") {
      corpo += `<path d="M0 260H400" stroke="${L}" stroke-opacity=".3" stroke-width="22"/><text x="200" y="285" text-anchor="middle" font-family="monospace" font-size="10" fill="${L}" opacity=".6">RUA (EXEMPLO)</text>`;
      if (tipo === "lotes") {
        corpo += `<path d="M70 40H330V240H70Z" fill="${O}" fill-opacity=".06" stroke="${L}" stroke-width="2"/><path d="M200 40V240" stroke="${O}" stroke-width="2.4" stroke-dasharray="8 6"/>`;
        corpo += `<text x="135" y="145" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="16" fill="${L}">LOTE 14-A</text><text x="265" y="145" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="16" fill="${L}">LOTE 14-B</text>`;
        corpo += `<text x="135" y="163" text-anchor="middle" font-family="monospace" font-size="11" fill="${L}">620 m²</text><text x="265" y="163" text-anchor="middle" font-family="monospace" font-size="11" fill="${L}">620 m²</text>`;
      } else {
        corpo += `<path d="M90 50 L300 38 L318 238 L80 240 Z" fill="${O}" fill-opacity=".08" stroke="${O}" stroke-width="2.4"/><path d="M150 120h90v80h-90z" fill="${L}" fill-opacity=".15" stroke="${L}" stroke-width="2"/><path d="M150 120l45-30 45 30" fill="none" stroke="${L}" stroke-width="2"/>`;
        corpo += `<text x="195" y="34" text-anchor="middle" font-family="monospace" font-size="11" fill="${L}">21,04 m</text><text x="330" y="140" font-family="monospace" font-size="11" fill="${L}">20,08 m</text>`;
      }
    } else if (tipo === "planta") {
      corpo += `<g stroke="${L}" stroke-width="4" fill="none"><path d="M70 50H330V250H70Z"/><path d="M200 50V160M70 160H250M250 160V250M200 115H330"/></g>`;
      corpo += `<g stroke="${O}" stroke-width="2" fill="none"><path d="M200 140a20 20 0 0 1 20 20M250 210a20 20 0 0 0-20 20"/></g>`;
      corpo += `<g font-family="sans-serif" font-size="11" fill="${L}" font-weight="600" text-anchor="middle"><text x="135" y="108">SALA</text><text x="265" y="85">SUÍTE</text><text x="265" y="140">QUARTO</text><text x="160" y="210">COZINHA</text><text x="290" y="210">BANHO</text></g>`;
      corpo += `<path d="M70 270H330" stroke="${O}" stroke-width="1.5"/><text x="200" y="288" text-anchor="middle" font-family="monospace" font-size="10" fill="${L}">13,00 m</text>`;
    }
    corpo += `<g transform="translate(366 268)" fill="${L}"><path d="M0-18 5 0H-5Z"/><text y="12" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700">N</text></g>`;
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Ilustração do projeto"><g stroke="${L}" stroke-opacity=".07">${grade}</g>${corpo}</svg>`;
  }
  $("#portfolio-grid").innerHTML = CFG.portfolio.map((p, i) => `<article class="proj reveal" style="transition-delay:${(i % 3) * 80}ms">
    <div class="proj__arte">${artePortfolio(p.arte, i + 3)}<span class="tag">Ilustrativo</span></div>
    <div class="proj__info"><h3>${esc(p.titulo)}</h3><dl><div><dt>Serviço</dt><dd>${esc(p.servico)}</dd></div><div><dt>Área</dt><dd>${esc(p.area)}</dd></div><div><dt>Cidade</dt><dd>${esc(p.cidade)}</dd></div></dl></div>
  </article>`).join("");

  $("#faq-lista").innerHTML = CFG.faq.map((f) => `<details class="reveal"><summary>${esc(f.p)}</summary><div class="faq__resposta"><p>${esc(f.r)}</p></div></details>`).join("");
  // acordeão: abre um por vez
  $("#faq-lista").addEventListener("toggle", (e) => { if (e.target.open) $$("#faq-lista details").forEach((d) => { if (d !== e.target) d.open = false; }); }, true);

  const E = CFG.empresa;
  $("#contato-info").innerHTML = `
    <li>${icone("whatsapp")}<div><b>WhatsApp</b><a href="${linkWhats("Olá! Vim pelo site da GeoMarco e quero falar sobre meu terreno.")}" target="_blank" rel="noopener">${esc(E.telefoneExibicao)}</a></div></li>
    <li>${icone("local")}<div><b>Endereço</b>${esc(E.endereco)}</div></li>
    <li>${icone("relogio")}<div><b>Horário</b>${E.horario.map(esc).join("<br>")}</div></li>
    <li>${icone("documento")}<div><b>E-mail e redes</b><a href="mailto:${esc(E.email)}">${esc(E.email)}</a>
      <div class="contato__redes">${E.redes.map((r) => `<a href="${esc(r.url)}" aria-label="${esc(r.nome)} (exemplo)">${icone(r.nome.toLowerCase())}</a>`).join("")}</div></div></li>`;
  const msgPadrao = "Olá! Vim pelo site da GeoMarco e quero falar sobre meu terreno.";
  ["#contato-whats", "#whats-flutuante", "#cine-whats"].forEach((s) => { $(s).href = linkWhats(msgPadrao); });
  $("#ano").textContent = new Date().getFullYear();

  // balão do WhatsApp aparece uma vez
  setTimeout(() => { const w = $("#whats-flutuante"); w.classList.add("dica"); setTimeout(() => w.classList.remove("dica"), 4200); }, 6000);

  /* =================================================================
     RODAPÉ CINEMATOGRÁFICO — porte do Motion Footer (GSAP + ScrollTrigger)
     ================================================================= */
  (function () {
    const termos = ["Topografia", "Agrimensura", "Georreferenciamento", "Usucapião", "Desmembramento", "Drone", "Locação de obra", "Arquitetura", "As built"];
    const item = `<div>${termos.map((t) => `<span>${t}</span><i aria-hidden="true"></i>`).join("")}</div>`;
    $(".cine__faixa-trilho").innerHTML = item + item;

    // no rodapé o WhatsApp já aparece como pílula: o botão flutuante sai de cena
    new IntersectionObserver(([en]) => document.body.classList.toggle("no-rodape", en.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.6] }).observe($("#cine"));
    $("#voltar-topo").addEventListener("click", () => scrollTo({ top: 0, behavior: reduzMovimento ? "auto" : "smooth" }));

    function iniciarGsap() {
      if (!window.gsap || !window.ScrollTrigger) return false;
      gsap.registerPlugin(ScrollTrigger);
      if (reduzMovimento) return true;
      const cine = $("#cine");
      gsap.fromTo(".cine__letreiro", { y: "10vh", scale: 0.8, opacity: 0 }, { y: "0vh", scale: 1, opacity: 1, ease: "power1.out", scrollTrigger: { trigger: cine, start: "top 80%", end: "bottom bottom", scrub: 1 } });
      gsap.fromTo([".cine__titulo", ".cine__pilulas"], { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: cine, start: "top 40%", end: "bottom bottom", scrub: 1 } });
      if (ponteiroFino) {
        $$(".magnetico").forEach((el) => {
          el.addEventListener("mousemove", (e) => {
            const r = el.getBoundingClientRect();
            const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
            gsap.to(el, { x: x * 0.4, y: y * 0.4, rotationX: -y * 0.15, rotationY: x * 0.15, scale: 1.05, ease: "power2.out", duration: 0.4 });
          });
          el.addEventListener("mouseleave", () => gsap.to(el, { x: 0, y: 0, rotationX: 0, rotationY: 0, scale: 1, ease: "elastic.out(1, 0.3)", duration: 1.2 }));
        });
      }
      // recalcula depois que imagens e fontes alteram a altura da página
      addEventListener("load", () => ScrollTrigger.refresh());
      return true;
    }
    if (!iniciarGsap()) addEventListener("load", iniciarGsap, { once: true });
  })();

  observarReveal();

  // expõe funções puras para testes automatizados
  window.GeoMarco = { calcularOrcamento, converter, inclinacao, lerNumero, medirPoligono, areaGeodesica, mascararTel, telValido, recomendar: quiz.recomendar, coverflow };
})();
