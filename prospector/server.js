// Prospector — servidor local. Rode com:  node server.js   e abra http://localhost:3333
import http from 'node:http';
import { exec } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { searchPlaces } from './lib/places.js';
import { searchOsm } from './lib/osm.js';
import { analyzeBusiness, mapLimit } from './lib/analyze.js';

const DIR = path.dirname(fileURLToPath(import.meta.url));
if (fs.existsSync(path.join(DIR, '.env'))) process.loadEnvFile(path.join(DIR, '.env'));

const PORT = Number(process.env.PORT) || 3333;
const API_KEY = process.env.GOOGLE_PLACES_API_KEY || '';
const DATA_DIR = path.join(DIR, 'data');

const split = (s, sep) => String(s || '').split(sep).map((x) => x.trim()).filter(Boolean);

function demoPlaces(niche, region) {
  const sites = ['', '', 'https://instagram.com/exemplo', 'http://site-que-nao-existe.invalid', '', 'https://www.example.com'];
  return sites.map((website, i) => ({
    id: `demo-${niche}-${region}-${i}`,
    name: `[DEMO] ${niche} Exemplo ${i + 1}`,
    address: `Rua Fictícia, ${100 + i * 10} — ${region}`,
    phone: `(11) 9${8000 + i}-12${30 + i}`,
    phoneIntl: `+55 11 9${8000 + i}-12${30 + i}`,
    website,
    rating: +(4 + (i % 10) / 10).toFixed(1),
    reviews: 20 * (i + 1),
    mapsUrl: 'https://maps.google.com',
    category: niche,
    niche,
    region,
  }));
}

async function runSearch({ niches, regions, max, source }) {
  if (source === 'google' && !API_KEY) throw new Error('Sem chave do Google: escolha a fonte "OpenStreetMap (grátis)" ou configure GOOGLE_PLACES_API_KEY no prospector/.env.');
  const seen = new Map();
  const errors = [];
  for (const niche of niches) {
    for (const region of regions) {
      try {
        const list = source === 'demo' ? demoPlaces(niche, region)
          : source === 'osm' ? await searchOsm({ niche, region, max })
          : await searchPlaces({ apiKey: API_KEY, niche, region, max });
        for (const p of list) if (!seen.has(p.id)) seen.set(p.id, p);
      } catch (e) {
        errors.push(`${niche} / ${region}: ${e.message}`);
      }
    }
  }
  const analyzed = await mapLimit([...seen.values()], 8, analyzeBusiness);
  analyzed.sort((a, b) => b.score - a.score);
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const file = path.join(DATA_DIR, `busca-${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
  fs.writeFileSync(file, JSON.stringify({ source, niches, regions, results: analyzed }, null, 2));
  return { results: analyzed, errors, savedTo: path.relative(DIR, file) };
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(fs.readFileSync(path.join(DIR, 'public', 'index.html')));
    }
    if (req.method === 'GET' && req.url === '/api/status') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ hasKey: Boolean(API_KEY) }));
    }
    if (req.method === 'POST' && req.url === '/api/analyze') {
      // Comércio adicionado à mão (achado no Google Maps / Instagram)
      let raw = '';
      for await (const chunk of req) raw += chunk;
      const b = JSON.parse(raw || '{}');
      const name = String(b.name || '').trim();
      if (!name) throw new Error('Informe pelo menos o nome do comércio.');
      const region = String(b.region || '').trim();
      let website = String(b.website || '').trim();
      if (/^@[\w.]+$/.test(website)) website = `https://instagram.com/${website.slice(1)}`;
      else if (website && !/^https?:\/\//i.test(website)) website = `http://${website}`;
      const q = encodeURIComponent(`${name} ${region}`.trim());
      const biz = {
        id: `manual-${Date.now()}`,
        name,
        address: region,
        phone: String(b.phone || '').trim(),
        phoneIntl: String(b.phone || '').trim(),
        website,
        rating: null,
        reviews: 0,
        mapsUrl: `https://www.google.com/maps/search/${q}`,
        googleUrl: `https://www.google.com/search?q=${q}`,
        category: String(b.niche || '').trim() || 'comércio',
        niche: String(b.niche || '').trim(),
        region,
        source: 'manual',
      };
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(await analyzeBusiness(biz)));
    }
    if (req.method === 'POST' && req.url === '/api/search') {
      let raw = '';
      for await (const chunk of req) raw += chunk;
      const body = JSON.parse(raw || '{}');
      const niches = split(body.niches, /[,;\n]/);
      const regions = split(body.regions, /[;\n]/); // vírgula faz parte do nome: "Moema, São Paulo"
      if (!niches.length || !regions.length) throw new Error('Informe pelo menos um nicho e uma região.');
      const source = body.demo ? 'demo' : ['google', 'osm', 'demo'].includes(body.source) ? body.source : (API_KEY ? 'google' : 'osm');
      const limit = source === 'google' ? 60 : 500; // o Google entrega no máximo 60 por busca
      const max = Math.min(limit, Math.max(1, Number(body.max) || limit));
      const out = await runSearch({ niches, regions, max, source });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(out));
    }
    res.writeHead(404).end('Não encontrado');
  } catch (e) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: e.message }));
  }
});

server.requestTimeout = 0; // buscas grandes podem levar vários minutos
function openBrowser() {
  const url = `http://localhost:${PORT}`;
  const cmd = process.platform === 'win32' ? `start "" "${url}"` : process.platform === 'darwin' ? `open "${url}"` : `xdg-open "${url}"`;
  exec(cmd);
}

server.on('error', (e) => {
  if (e.code !== 'EADDRINUSE') return console.error(e);
  // Já está rodando (ex.: clicou no ícone de novo): só abre o navegador e sai
  console.log(`\n  O Prospector já está aberto: http://localhost:${PORT}\n`);
  if (process.env.OPEN_BROWSER) { openBrowser(); setTimeout(() => process.exit(0), 1500); }
});
server.listen(PORT, () => {
  console.log(`\n  Prospector rodando em http://localhost:${PORT}`);
  console.log(API_KEY ? '  Chave do Google Places: OK\n' : '  Sem chave do Google — usando OpenStreetMap (grátis).\n');
  console.log('  Deixe esta janela aberta enquanto usa. Para desligar, feche-a.\n');
  if (process.env.OPEN_BROWSER) openBrowser();
});
