// Captura uma cena 3D em vários pontos da rolagem: node scripts/capturar-cena.cjs batimetria [porta]
// Requer o servidor de desenvolvimento rodando (npm run dev). Salva em /tmp/cenas/<cena>-<p>.png
const { chromium } = require('playwright')
const { mkdirSync } = require('node:fs')
;(async () => {
const cena = process.argv[2] || 'topografia'
const porta = process.argv[3] || '5173'
const largura = Number(process.argv[4] || 1280)
const altura = Number(process.argv[5] || 720)
mkdirSync('/tmp/cenas', { recursive: true })
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: largura, height: altura }, deviceScaleFactor: 1 })
const erros = []
page.on('console', m => m.type() === 'error' && erros.push(m.text()))
page.on('pageerror', e => erros.push(String(e)))
await page.goto(`http://localhost:${porta}/cenas.html?cena=${cena}`)
await page.waitForSelector('body[data-ready="1"]', { timeout: 60000 }).catch(e => { console.log('NÃO CARREGOU:\n' + erros.join('\n')); process.exit(1) })
for (const p of [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1]) {
  await page.evaluate(v => window.setP(v), p)
  await page.waitForTimeout(700)
  await page.screenshot({ path: `/tmp/cenas/${cena}-${p}.png` })
}
console.log(erros.length ? 'ERROS:\n' + erros.join('\n') : 'sem erros no console')
await browser.close()

})()
