/**
 * Bancada de testes das cenas 3D: /cenas.html?cena=batimetria&p=0.5
 * Mostra uma cena em tela cheia com um controle de progresso. window.setP(v) move a cena (usado nas capturas).
 */
import { mountScene, type SceneKind, type SceneHandle } from './scenes/core'
import { HUDS } from './scenes/hud'

const KINDS: SceneKind[] = ['topografia', 'georreferenciamento', 'aereo', 'batimetria', 'hibrido', 'laser']
const q = new URLSearchParams(location.search)
const kind = (q.get('cena') as SceneKind) || 'topografia'
const sel = document.getElementById('cena') as HTMLSelectElement
const range = document.getElementById('p') as HTMLInputElement
const pv = document.getElementById('pv')!
const hudEl = document.getElementById('hud')!
KINDS.forEach(k => sel.add(new Option(k, k, k === kind, k === kind)))
sel.onchange = () => (location.search = `?cena=${sel.value}`)

let handle: SceneHandle | null = null
const setP = (v: number) => {
  range.value = String(v)
  pv.textContent = v.toFixed(3)
  handle?.setProgress(v)
  const h = HUDS[kind].hud(v)
  hudEl.textContent = h.readouts.map(([a, b]) => `${a}: ${b}`).join('\n') + (h.stamp ? `\n✓ ${h.stamp}` : '')
}
;(window as unknown as { setP: typeof setP }).setP = setP
range.oninput = () => setP(Number(range.value))

mountScene(document.getElementById('stage')!, kind, document.getElementById('labels')!).then(h => {
  handle = h
  setP(Number(q.get('p') ?? 0))
  document.body.dataset.ready = '1'
})
