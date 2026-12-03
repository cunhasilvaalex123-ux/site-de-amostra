/**
 * Renders the GEOFORMA field landscapes in headless Chromium and writes them to src/components/geoforma/field/
 * as WebP: sky (opaque) and grass (transparent) for the scroll story's hero, rock (opaque) and rockfg
 * (transparent) for its picture panel.
 *
 *   node scripts/geoforma-field/render.mjs [hero|pic|plan]
 *
 * plan renders the before / after pair (aerial photo and survey plan of the same site) from plan.html.
 */
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { extname, join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const which = process.argv[2] ?? 'all'
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2' }

const server = createServer(async (req, res) => {
  try {
    const path = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname))
    if (!path.startsWith(root)) throw new Error('outside root')
    const body = await readFile(path)
    res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404)
    res.end()
  }
})
await new Promise(r => server.listen(0, '127.0.0.1', r))
const { port } = server.address()

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const page = await browser.newPage({ viewport: { width: 1200, height: 800 } })
page.on('console', m => console.log('[page]', m.text()))
page.on('pageerror', e => console.error('[page error]', e))
let out
if (which === 'plan') {
  await page.goto(`http://127.0.0.1:${port}/scripts/geoforma-field/plan.html`)
  await page.waitForFunction(() => window.planReady === true)
  out = await page.evaluate(() => window.renderPlan())
} else {
  await page.goto(`http://127.0.0.1:${port}/scripts/geoforma-field/index.html`)
  await page.waitForFunction(() => window.fieldReady === true)
  out = await page.evaluate(w => window.renderField(w), which)
}

const dir = join(root, 'src/components/geoforma/field')
await mkdir(dir, { recursive: true })
for (const [name, url] of Object.entries(out)) {
  const buf = Buffer.from(url.split(',')[1], 'base64')
  await writeFile(join(dir, `${name}.webp`), buf)
  console.log(name.padEnd(7), Math.round(buf.length / 1024), 'KB')
}
await browser.close()
server.close()
