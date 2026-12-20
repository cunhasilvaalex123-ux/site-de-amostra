// Analisa a presença digital de um comércio e calcula a "nota de oportunidade".

const SOCIAL = /(instagram\.com|facebook\.com|fb\.com|linktr\.ee|linktree|wa\.me|whatsapp\.com|tiktok\.com|bio\.link|beacons\.ai|taplink)/i;
// Páginas de diretório/marketplace: o comércio aparece lá, mas não tem site próprio
const DIRECTORY = /(zomato\.com|ifood\.com|tripadvisor\.|guiamais\.|apontador\.|pizzariaweb\.|doctoralia\.|boaconsulta\.|yelp\.|foursquare\.|telelistas\.|encontra[a-z]*\.com|solutudo\.|cylex|hotfrog|guiadacidade|google\.com\/maps|goo\.gl\/maps|maps\.app\.goo\.gl|booksy\.com|trinks\.com|anota\.ai|goomer\.app|ubereats|rappi\.|aiqfome)/i;
const FREE_BUILDER = /(wixsite\.com|blogspot\.|wordpress\.com|webnode\.|site123\.|negocio\.site|business\.site|godaddysites\.com|ueniweb|yolasite)/i;
const PARKED = /(domain (is )?for sale|dom[ií]nio (est[aá] )?(à|a) venda|este dom[ií]nio|parked domain|index of \/|site em constru[cç][aã]o|em manuten[cç][aã]o|coming soon|account suspended|conta suspensa|default web site page|hostgator|it works!)/i;
const WHATSAPP = /(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|whatsapp)/i;

// Nichos onde agendamento online é um diferencial vendável
const NEEDS_BOOKING = /(dent|odonto|cl[ií]nic|m[eé]dic|psic|fisio|nutri|est[eé]tic|sal[aã]o|barbear|cabel|manicure|unha|sobrancelha|spa|massag|veterin|pet ?shop|banho e tosa|academia|pilates|yoga|personal|dermat|oftalm|pediat|laborat|terap|podolog|tatu|studio)/i;
const BOOKING_SIGNS = /(calendly|doctoralia|booksy|trinks|simplesdental|clinicorp|feegow|amplimed|ninsaude|iclinic|setmore|avec\.app|belasis|salaovip|gendo|agendor|zenklub|agendar|agendamento|agende|marque (sua|uma) (consulta|avalia)|marcar (consulta|hor[aá]rio)|reserv(e|ar) (seu|um) hor[aá]rio|book now|appointment)/i;

// Restaurantes: cardápio digital / pedido online
const NEEDS_MENU = /(restaurante|lanchonete|pizzaria|hamburgueria|a[cç]a[ií]|padaria|confeitaria|doceria|sushi|marmita|bar\b|cafeteria)/i;
const MENU_SIGNS = /(ifood|anota\.ai|goomer|cardapio|card[aá]pio|delivery|fa[cç]a seu pedido|pe[cç]a (j[aá]|agora|online)|aiqfome|rappi)/i;

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

async function fetchSite(url) {
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
      headers: { 'User-Agent': UA, Accept: 'text/html,*/*' },
    });
    const html = (await res.text()).slice(0, 400_000);
    return { ok: res.ok, status: res.status, finalUrl: res.url || url, html };
  } catch (err) {
    return { ok: false, status: 0, finalUrl: url, html: '', error: err?.cause?.code || (err?.name === 'TimeoutError' ? 'demorou demais' : err?.cause?.message || err?.message || 'erro') };
  }
}

export async function analyzeBusiness(biz) {
  const issues = [];
  const niche = `${biz.niche} ${biz.category}`;
  const wantsBooking = NEEDS_BOOKING.test(niche);
  const wantsMenu = NEEDS_MENU.test(niche);
  let status;
  let score;

  if (!biz.website) {
    status = 'sem_site';
    issues.push(biz.source === 'osm' ? 'Nenhum site no mapa — confira no Google antes de abordar' : 'Não tem site no Google');
    score = 85;
  } else if (SOCIAL.test(biz.website)) {
    status = 'so_rede_social';
    issues.push('O "site" é só rede social / link na bio');
    score = 75;
  } else if (DIRECTORY.test(biz.website)) {
    status = 'so_rede_social';
    issues.push(`Sem site próprio — só aparece em diretório (${new URL(biz.website).hostname.replace(/^www\./, '')})`);
    score = 75;
  } else {
    const site = await fetchSite(biz.website);
    const html = site.html;
    if (!site.ok || site.status >= 400) {
      status = 'fora_do_ar';
      issues.push(site.status ? `Site retorna erro ${site.status}` : `Site não abre (${site.error})`);
      score = 90;
    } else if (PARKED.test(html.slice(0, 20000)) || html.replace(/<[^>]+>/g, '').trim().length < 300) {
      status = 'fora_do_ar';
      issues.push('Site parado / em construção / domínio estacionado');
      score = 88;
    } else {
      status = 'site_fraco';
      score = 20;
      if (!site.finalUrl.startsWith('https://')) { issues.push('Sem HTTPS (cadeado)'); score += 12; }
      if (!/<meta[^>]+name=["']?viewport/i.test(html)) { issues.push('Não é adaptado para celular'); score += 15; }
      if (FREE_BUILDER.test(site.finalUrl)) { issues.push('Site em plataforma gratuita/amadora'); score += 12; }
      const years = [...html.matchAll(/(?:©|&copy;|copyright)\s*(?:[^<]{0,20}?)((?:19|20)\d{2})/gi)].map((m) => +m[1]);
      const last = years.length ? Math.max(...years) : null;
      if (last && last <= new Date().getFullYear() - 3) { issues.push(`Rodapé desatualizado (© ${last})`); score += 10; }
      const oldTech = [
        [/<(font|center|marquee|frameset)\b/i, 'tags de HTML antigas'],
        [/\.swf\b|shockwave-flash/i, 'Flash'],
        [/jquery[.-]1\.\d/i, 'jQuery muito antigo'],
        [/bootstrap(\.min)?\.css\?v?=?[23]\.|bootstrap\/[23]\./i, 'Bootstrap antigo'],
        [/<table[^>]+(width|bgcolor)=/i, 'layout em tabelas'],
      ].filter(([re]) => re.test(html)).map(([, t]) => t);
      if (oldTech.length) { issues.push(`Design/tecnologia ultrapassada (${oldTech.join(', ')})`); score += 15; }
      if (!WHATSAPP.test(html)) { issues.push('Sem botão de WhatsApp'); score += 8; }
      if (wantsBooking && !BOOKING_SIGNS.test(html)) { issues.push('Sem agendamento online'); score += 22; }
      if (wantsMenu && !MENU_SIGNS.test(html)) { issues.push('Sem cardápio digital / pedido online'); score += 18; }
      if (issues.some((i) => i.startsWith('Sem agendamento') || i.startsWith('Sem cardápio'))) status = 'sem_sistema';
      else if (issues.length === 0) { status = 'ok'; score = 5; }
    }
  }

  if (!['site_fraco', 'sem_sistema', 'ok'].includes(status)) {
    if (wantsBooking) issues.push('Nicho que pede agendamento online');
    if (wantsMenu) issues.push('Nicho que pede cardápio digital');
  }

  // Negócio com muitas avaliações = estabelecido, com mais chance de pagar
  score += Math.min(10, Math.round((biz.reviews || 0) / 25));
  score = Math.max(0, Math.min(100, score));

  return { ...biz, status, issues, score, whatsapp: toWhatsApp(biz.phoneIntl || biz.phone), pitch: pitch(biz, status, issues) };
}

/** Converte telefone para link wa.me. Marca se parece celular (9 dígitos após o DDD). */
function toWhatsApp(phone) {
  let d = (phone || '').replace(/\D/g, '');
  if (!d) return null;
  if (!d.startsWith('55')) d = '55' + d.replace(/^0/, '');
  const local = d.slice(4);
  return { number: d, mobile: local.length === 9 && local.startsWith('9') };
}

function pitch(biz, status, issues) {
  const nome = biz.name;
  const intro = `Olá! Tudo bem? Encontrei a ${nome} pesquisando negócios da região`;
  const nota = biz.rating ? ` e vi que vocês têm ótimas avaliações (${biz.rating}★)` : '';
  switch (status) {
    case 'sem_site':
      return `${intro}${nota}, mas reparei que vocês ainda não têm um site. Eu crio sites profissionais${issues.some((i) => i.includes('agendamento')) ? ' com agendamento online automático' : ''} que ajudam a aparecer mais no Google e a receber clientes direto pelo WhatsApp. Posso te mostrar um exemplo sem compromisso?`;
    case 'so_rede_social':
      return `${intro}${nota}. Vi que hoje vocês não têm um site próprio — só redes sociais ou páginas de terceiros. Um site próprio passa mais confiança e aparece no Google para quem ainda não segue vocês. Posso te mandar um modelo de como ficaria?`;
    case 'fora_do_ar':
      return `${intro}${nota}. Tentei acessar o site de vocês (${biz.website}) e ele não está abrindo — quem procura vocês no Google pode estar desistindo. Eu consigo colocar um site novo e rápido no ar. Quer que eu te mostre?`;
    case 'sem_sistema':
    case 'site_fraco':
      return `${intro}${nota}. Dei uma olhada no site e notei alguns pontos que podem estar custando clientes: ${issues.slice(0, 3).join('; ').toLowerCase()}. Eu faço uma versão moderna${issues.some((i) => i.includes('agendamento')) ? ' com agendamento online' : ''}. Posso te mandar uma prévia?`;
    default:
      return `${intro}${nota}. Trabalho com sites e sistemas para negócios locais — se um dia precisarem, fico à disposição!`;
  }
}

/** Roda tarefas com limite de concorrência. */
export async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await fn(items[idx], idx);
    }
  });
  await Promise.all(workers);
  return out;
}
