// Busca de comércios no OpenStreetMap — grátis, sem chave e sem cartão.
// 1) Nominatim transforma "Moema, São Paulo" numa área do mapa.
// 2) Overpass lista os comércios daquele nicho dentro da área.

const UA = 'Prospector/1.0 (ferramenta pessoal de prospeccao)';
const NOMINATIM = 'https://nominatim.openstreetmap.org/search';
const OVERPASS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
];

// Nicho em português → etiquetas do OpenStreetMap. Quem não estiver aqui é buscado pelo nome.
const NICHES = [
  [/dent|odonto/i, ['amenity=dentist', 'healthcare=dentist']],
  [/veterin/i, ['amenity=veterinary']],
  [/pet ?shop|banho e tosa/i, ['shop=pet']],
  [/barbear/i, ['shop=hairdresser']],
  [/sal[aã]o|cabel/i, ['shop=hairdresser']],
  [/est[eé]tic|manicure|unha|sobrancelha|depila/i, ['shop=beauty']],
  [/massag|spa\b/i, ['shop=massage', 'leisure=spa']],
  [/psic/i, ['healthcare=psychotherapist', 'healthcare:speciality=psychiatry']],
  [/fisio/i, ['healthcare=physiotherapist']],
  [/nutri/i, ['healthcare=nutrition_counselling']],
  [/cl[ií]nic|m[eé]dic|consult[oó]rio/i, ['amenity=clinic', 'amenity=doctors', 'healthcare=clinic', 'healthcare=doctor']],
  [/laborat/i, ['healthcare=laboratory']],
  [/farm[aá]c|drogaria/i, ['amenity=pharmacy']],
  [/[oó]tica/i, ['shop=optician']],
  [/academia|crossfit|muscula/i, ['leisure=fitness_centre']],
  [/pizz/i, ['cuisine=pizza']],
  [/hamburg|burger/i, ['cuisine=burger']],
  [/sushi|japon/i, ['cuisine=sushi', 'cuisine=japanese']],
  [/restaurante|marmit/i, ['amenity=restaurant']],
  [/lanchonete|lanche/i, ['amenity=fast_food']],
  [/cafeteria|caf[eé]\b/i, ['amenity=cafe']],
  [/sorvet|a[cç]a[ií]/i, ['amenity=ice_cream']],
  [/padaria/i, ['shop=bakery']],
  [/confeitaria|doceria|bolo/i, ['shop=confectionery', 'shop=pastry']],
  [/\bbar\b|boteco|pub/i, ['amenity=bar', 'amenity=pub']],
  [/mercado|mercearia/i, ['shop=supermarket', 'shop=convenience']],
  [/a[cç]ougue/i, ['shop=butcher']],
  [/hortifruti|sacol[aã]o|quitanda/i, ['shop=greengrocer']],
  [/roupa|moda|boutique/i, ['shop=clothes']],
  [/cal[cç]ado|sapat/i, ['shop=shoes']],
  [/floricultura|flor/i, ['shop=florist']],
  [/papelaria/i, ['shop=stationery']],
  [/material de constru|materiais de constru|ferragem/i, ['shop=hardware', 'shop=doityourself']],
  [/m[oó]veis/i, ['shop=furniture']],
  [/celular|eletr[oô]nic|inform[aá]tica/i, ['shop=mobile_phone', 'shop=electronics', 'shop=computer']],
  [/oficina|mec[aâ]nic|auto ?center/i, ['shop=car_repair']],
  [/auto ?pe[cç]as/i, ['shop=car_parts']],
  [/lava ?r[aá]pido|lava ?jato/i, ['amenity=car_wash']],
  [/autoescola|auto escola/i, ['amenity=driving_school']],
  [/tatu/i, ['shop=tattoo']],
  [/advoga/i, ['office=lawyer']],
  [/contab/i, ['office=accountant']],
  [/imobili/i, ['office=estate_agent']],
  [/hotel|pousada|hostel/i, ['tourism=hotel', 'tourism=guest_house', 'tourism=hostel']],
  [/escola|curso|idioma/i, ['amenity=school', 'amenity=language_school', 'amenity=college']],
  [/lavanderia/i, ['shop=laundry', 'shop=dry_cleaning']],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => s.replace(/[\\"]/g, '\\$&');

let lastNominatim = 0;
const areaCache = new Map();

/** "Moema, São Paulo" → filtro de área do Overpass. */
async function resolveArea(region) {
  if (areaCache.has(region)) return areaCache.get(region);
  const wait = 1100 - (Date.now() - lastNominatim); // regra do Nominatim: 1 pedido por segundo
  if (wait > 0) await sleep(wait);
  lastNominatim = Date.now();
  const url = `${NOMINATIM}?format=json&limit=5&countrycodes=br&accept-language=pt-BR&q=${encodeURIComponent(region)}`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`OpenStreetMap (Nominatim) respondeu ${res.status}`);
  const list = await res.json();
  if (!list.length) throw new Error(`Não encontrei a região "${region}" no mapa. Tente "Bairro, Cidade".`);
  const hit = list.find((r) => r.osm_type === 'relation') || list[0];
  let area;
  if (hit.osm_type === 'relation') {
    area = { setup: `area(id:${3600000000 + Number(hit.osm_id)})->.a;`, filter: '(area.a)' };
  } else {
    // Ponto ou rua: usa um raio de ~1,5 km em volta
    area = { setup: '', filter: `(around:1500,${hit.lat},${hit.lon})` };
  }
  areaCache.set(region, area);
  return area;
}

function buildQuery(niche, area) {
  const rule = NICHES.find(([re]) => re.test(niche));
  const parts = [];
  if (rule) {
    for (const tag of rule[1]) {
      const [k, v] = tag.split('=');
      parts.push(`nwr["${k}"="${v}"]["name"]${area.filter};`);
    }
  }
  if (!rule || /barbear|pizz|a[cç]a[ií]|hamburg/i.test(niche)) {
    // Busca também pelo nome (ex.: "Barbearia do Zé"), só entre comércios
    const GENERIC = /^(loja|casa|centro|servi[cç]os?|com[eé]rcio|empresa|studio|est[uú]dio|de|da|do|das|dos|e|para)$/i;
    const words = niche.trim().split(/\s+/).filter((w) => w.length > 2 && !GENERIC.test(w));
    const word = esc(words.sort((a, b) => b.length - a.length)[0] || niche.trim());
    for (const k of ['shop', 'amenity', 'office', 'craft', 'healthcare', 'leisure']) {
      parts.push(`nwr["${k}"]["name"~"${word}",i]${area.filter};`);
    }
  }
  return `[out:json][timeout:90];${area.setup}(${parts.join('')});out center tags;`;
}

/** Pergunta ao Overpass. Se estiver lotado, espera e tenta de novo (até ~2 min). */
async function overpass(query, onWait = () => {}) {
  const waits = [0, 8000, 15000, 30000, 60000];
  let lastErr;
  for (const wait of waits) {
    if (wait) { onWait(wait); await sleep(wait); }
    for (const url of OVERPASS) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' },
          body: 'data=' + encodeURIComponent(query),
          signal: AbortSignal.timeout(120000),
        });
        const text = await res.text();
        if (res.ok && text.trimStart().startsWith('{')) return JSON.parse(text);
        // Espelho com defeito ou servidor lotado devolvem HTML/XML no lugar de JSON
        const why = text.replace(/<[^>]+>/g, ' ').match(/(Error[^.]*|at capacity|rate_limited|Too Many Requests|timeout)/i)?.[0];
        lastErr = new Error(`${new URL(url).host} respondeu ${res.status}${why ? ` (${why.trim().slice(0, 80)})` : ''}`);
      } catch (e) {
        lastErr = new Error(`${new URL(url).host}: ${e.cause?.code || e.message}`);
      }
    }
  }
  console.error('  Overpass:', lastErr?.message);
  throw new Error('O servidor gratuito do OpenStreetMap está lotado agora. Busque esse item de novo em alguns minutos.');
}

function normUrl(u) {
  if (!u) return '';
  u = u.trim().split(/[;\s]/)[0];
  if (/^@?[\w.]+$/.test(u) && !u.includes('.')) return ''; // só um @usuario solto
  return /^https?:\/\//i.test(u) ? u : `http://${u}`;
}

export async function searchOsm({ niche, region, max = 200 }) {
  const area = await resolveArea(region);
  const data = await overpass(buildQuery(niche, area));
  const out = [];
  for (const el of data.elements || []) {
    const t = el.tags || {};
    if (!t.name) continue;
    const lat = el.lat ?? el.center?.lat;
    const lon = el.lon ?? el.center?.lon;
    const insta = t['contact:instagram'] || t.instagram || '';
    const fb = t['contact:facebook'] || t.facebook || '';
    let website = normUrl(t.website || t['contact:website'] || t.url || '');
    if (!website && insta) website = insta.startsWith('http') ? insta : `https://instagram.com/${insta.replace(/^@/, '')}`;
    if (!website && fb) website = fb.startsWith('http') ? fb : `https://facebook.com/${fb}`;
    const phone = (t.phone || t['contact:phone'] || t['contact:mobile'] || t['contact:whatsapp'] || '').split(';')[0].trim();
    const address = [
      [t['addr:street'], t['addr:housenumber']].filter(Boolean).join(', '),
      t['addr:suburb'],
      t['addr:city'],
    ].filter(Boolean).join(' — ') || region;
    out.push({
      id: `osm-${el.type}-${el.id}`,
      name: t.name,
      address,
      phone,
      phoneIntl: phone,
      website,
      rating: null,
      reviews: 0,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t.name} ${lat},${lon}`)}`,
      googleUrl: `https://www.google.com/search?q=${encodeURIComponent(`${t.name} ${region}`)}`,
      category: niche,
      niche,
      region,
      source: 'osm',
    });
    if (out.length >= max) break;
  }
  return out;
}
