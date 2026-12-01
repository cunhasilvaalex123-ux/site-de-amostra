import { useDeferredValue, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { contourPaths, createTerrain } from '../../lib/terrain'
import s from './TerrainLab.module.css'

const W = 1000
const H = 625
const SIZE_M = 1000 // synthetic plate width in metres
const ZMAX = 120 // synthetic elevation range in metres
const nf = (n: number, d = 1) => n.toLocaleString('pt-BR', { maximumFractionDigits: d, minimumFractionDigits: d })

type Pt = { u: number; v: number }

/**
 * Interactive contour lab on a SYNTHETIC surface. Every number shown is
 * computed from that surface; nothing here represents a real site.
 */
export function TerrainLab() {
  const [seed, setSeed] = useState(2024)
  const [levels, setLevels] = useState(20)
  const [rough, setRough] = useState(2.2)
  const [ridge, setRidge] = useState(0.3)
  const [points, setPoints] = useState<Pt[]>([])
  const [cursor, setCursor] = useState<Pt>({ u: 0.5, v: 0.5 })
  const [hovering, setHovering] = useState(false)
  const svg = useRef<SVGSVGElement>(null)

  const dLevels = useDeferredValue(levels)
  const dRough = useDeferredValue(rough)
  const dRidge = useDeferredValue(ridge)
  const terrain = useMemo(() => createTerrain({ seed, cols: 150, rows: 94, scale: dRough, ridge: dRidge }), [seed, dRough, dRidge])
  const lines = useMemo(() => contourPaths(terrain, dLevels, W, H), [terrain, dLevels])
  const z = (p: Pt) => terrain.sample(p.u, p.v) * ZMAX
  const equid = ZMAX / dLevels

  const toPt = (e: PointerEvent): Pt => {
    const r = svg.current!.getBoundingClientRect()
    return { u: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), v: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) }
  }
  const add = (p: Pt) => setPoints((ps) => [...ps, p].slice(-8))

  const onKey = (e: KeyboardEvent) => {
    const st = e.shiftKey ? 0.05 : 0.01
    const mv: Record<string, [number, number]> = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }
    if (e.key in mv) {
      e.preventDefault()
      setHovering(true)
      setCursor((c) => ({ u: Math.min(1, Math.max(0, c.u + mv[e.key][0])), v: Math.min(1, Math.max(0, c.v + mv[e.key][1])) }))
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      add(cursor)
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      setPoints((ps) => ps.slice(0, -1))
    }
  }

  // Profile between the last two points
  const a = points[points.length - 2]
  const b = points[points.length - 1]
  const profile = useMemo(() => {
    if (!a || !b) return null
    const n = 120
    const ys = Array.from({ length: n + 1 }, (_, i) => terrain.sample(a.u + ((b.u - a.u) * i) / n, a.v + ((b.v - a.v) * i) / n) * ZMAX)
    const dist = Math.hypot((b.u - a.u) * SIZE_M, (b.v - a.v) * (SIZE_M * H) / W)
    const min = Math.min(...ys)
    const max = Math.max(...ys)
    const d = ys.map((y, i) => `${i ? 'L' : 'M'}${(i / n) * 400} ${110 - ((y - 0) / ZMAX) * 100}`).join('')
    return { d, dist, min, max, slope: dist ? ((ys[n] - ys[0]) / dist) * 100 : 0 }
  }, [a, b, terrain])

  return (
    <div className={s.lab}>
      <div className={s.plateWrap}>
        <svg
          ref={svg}
          className={s.plate}
          viewBox={`0 0 ${W} ${H}`}
          tabIndex={0}
          role="application"
          aria-label="Superfície sintética. Use as setas para mover a mira e Enter para marcar um ponto; Delete remove o último."
          aria-describedby="lab-readout"
          data-cursor="Marcar ponto"
          onPointerMove={(e) => {
            setHovering(true)
            setCursor(toPt(e))
          }}
          onPointerLeave={() => setHovering(false)}
          onClick={(e) => add(toPt(e as unknown as PointerEvent))}
          onKeyDown={onKey}
        >
          {lines.map((l, i) => (
            <path key={i} d={l.d} className={l.index ? s.idx : s.ln} />
          ))}
          {points.length > 1 && <polyline points={points.map((p) => `${p.u * W},${p.v * H}`).join(' ')} className={s.traverse} />}
          {points.map((p, i) => (
            <g key={i} transform={`translate(${p.u * W} ${p.v * H})`}>
              <circle r="6" className={s.pt} />
              <text x="10" y="-8" className={s.ptLabel}>
                P{i + 1} · {nf(z(p))} m
              </text>
            </g>
          ))}
          {hovering && (
            <g transform={`translate(${cursor.u * W} ${cursor.v * H})`} className={s.cross} aria-hidden="true">
              <path d="M-16 0h10M6 0h10M0 -16v10M0 6v10" />
              <circle r="3" />
            </g>
          )}
        </svg>
        <p id="lab-readout" className={`mono ${s.readout}`} aria-live="polite">
          {hovering ? `Mira: x ${nf(cursor.u * SIZE_M, 0)} m · y ${nf(cursor.v * SIZE_M * (H / W), 0)} m · cota ${nf(z(cursor))} m` : 'Mova o cursor ou use as setas sobre a superfície'}
        </p>
      </div>

      <div className={s.panel}>
        <fieldset className={s.controls}>
          <legend className="mono">Parâmetros</legend>
          <label>
            <span>Curvas de nível <b className="mono">{levels} · equidistância {nf(equid)} m</b></span>
            <input type="range" min={8} max={40} value={levels} onChange={(e) => setLevels(+e.target.value)} />
          </label>
          <label>
            <span>Rugosidade <b className="mono">{nf(rough)}</b></span>
            <input type="range" min={1} max={4.5} step={0.1} value={rough} onChange={(e) => setRough(+e.target.value)} />
          </label>
          <label>
            <span>Caráter de crista <b className="mono">{nf(ridge, 2)}</b></span>
            <input type="range" min={0} max={0.8} step={0.02} value={ridge} onChange={(e) => setRidge(+e.target.value)} />
          </label>
          <div className={s.btns}>
            <button type="button" onClick={() => setSeed((x) => (x * 7919 + 13) % 100000)}>Novo terreno</button>
            <button type="button" onClick={() => setPoints([])} disabled={!points.length}>Limpar pontos</button>
          </div>
        </fieldset>

        <section className={s.profile} aria-label="Perfil entre os dois últimos pontos">
          <p className="mono">Perfil {points.length > 1 ? `P${points.length - 1} → P${points.length}` : ''}</p>
          {profile ? (
            <>
              <svg viewBox="0 0 400 120" className={s.chart} role="img" aria-label={`Perfil com distância de ${nf(profile.dist, 0)} metros`}>
                <path d="M0 110H400M0 10H400" className={s.axis} />
                <path d={`${profile.d}L400 120L0 120Z`} className={s.area} />
                <path d={profile.d} className={s.line} />
              </svg>
              <dl className={s.stats}>
                <div><dt className="mono">Distância</dt><dd>{nf(profile.dist, 0)} m</dd></div>
                <div><dt className="mono">Desnível</dt><dd>{nf(z(b) - z(a))} m</dd></div>
                <div><dt className="mono">Declividade média</dt><dd>{nf(profile.slope)}%</dd></div>
                <div><dt className="mono">Mín. / máx.</dt><dd>{nf(profile.min, 0)} / {nf(profile.max, 0)} m</dd></div>
              </dl>
            </>
          ) : (
            <p className={s.hint}>Marque dois pontos na superfície para traçar um perfil topográfico entre eles.</p>
          )}
        </section>
        <p className={`mono ${s.disc}`}>Superfície sintética gerada por ruído procedural ({SIZE_M} m × {Math.round(SIZE_M * H / W)} m, cotas de 0 a {ZMAX} m). Valores para demonstração — não correspondem a nenhum terreno real.</p>
      </div>
    </div>
  )
}
