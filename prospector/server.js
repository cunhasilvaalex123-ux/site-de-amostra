// Prospector — servidor local. Rode com:  node server.js   e abra http://localhost:3333
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { searchPlaces } from './lib/places.js';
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

async function runSearch({ niches, regions, max, demo }) {
  if (!demo && !API_KEY) throw new Error('Configure GOOGLE_PLACES_API_KEY no arquivo prospector/.env (veja o README) ou marque "modo demonstração".');
  const seen = new Map();
  const errors = [];
  for (const niche of niches) {
    for (const region of regions) {
      try {
        const list = demo ? demoPlaces(niche, region) : await searchPlaces({ apiKey: API_KEY, niche, region, max });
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
  fs.writeFileSync(file, JSON.stringify({ niches, regions, results: analyzed }, null, 2));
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
    if (req.method === 'POST' && req.url === '/api/search') {
      let raw = '';
      for await (const chunk of req) raw += chunk;
      const body = JSON.parse(raw || '{}');
      const niches = split(body.niches, /[,;\n]/);
      const regions = split(body.regions, /[;\n]/); // vírgula faz parte do nome: "Moema, São Paulo"
      if (!niches.length || !regions.length) throw new Error('Informe pelo menos um nicho e uma região.');
      const max = Math.min(60, Math.max(1, Number(body.max) || 60));
      const out = await runSearch({ niches, regions, max, demo: Boolean(body.demo) });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(out));
    }
    res.writeHead(404).end('Não encontrado');
  } catch (e) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: e.message }));
  }
});

server.listen(PORT, () => {
  console.log(`\n  Prospector rodando em http://localhost:${PORT}`);
  console.log(API_KEY ? '  Chave do Google Places: OK\n' : '  ⚠ Sem GOOGLE_PLACES_API_KEY — só o modo demonstração vai funcionar.\n');
});
