import { fmtArea, type ResultadoMapa } from '../lib/area'
import { useEffect, useRef, useState } from 'react'
import 'leaflet/dist/leaflet.css'
import type * as LT from 'leaflet'

/**
 * MAPA OPCIONAL DO ORÇAMENTO: o cliente toca no mapa para marcar os cantos da área (a área é calculada) ou só
 * marca o local. Imagem de satélite da Esri. O Leaflet só é carregado quando o cliente abre o mapa.
 */

const CENTRO: [number, number] = [-18.7814, -40.9803] // Mantena-MG

/** Área de um polígono em coordenadas geográficas (m²), fórmula esférica */
const areaGeo = (pts: [number, number][]) => {
  if (pts.length < 3) return 0
  const R = 6378137
  let s = 0
  for (let i = 0; i < pts.length; i++) {
    const [la1, lo1] = pts[i]
    const [la2, lo2] = pts[(i + 1) % pts.length]
    s += ((lo2 - lo1) * Math.PI) / 180 * (2 + Math.sin((la1 * Math.PI) / 180) + Math.sin((la2 * Math.PI) / 180))
  }
  return Math.abs((s * R * R) / 2)
}


export default function MapaArea({ onChange }: { onChange: (r: ResultadoMapa) => void }) {
  const host = useRef<HTMLDivElement>(null)
  const mapRef = useRef<LT.Map | null>(null)
  const [pts, setPts] = useState<[number, number][]>([])
  const [erro, setErro] = useState('')
  const layers = useRef<{ poly?: LT.Polygon; marks: LT.CircleMarker[] }>({ marks: [] })
  const LRef = useRef<typeof LT | null>(null)

  useEffect(() => {
    let vivo = true
    import('leaflet')
      .then(mod => {
        if (!vivo || !host.current) return
        const L = (mod as unknown as { default: typeof LT }).default ?? (mod as unknown as typeof LT)
        LRef.current = L
        const map = L.map(host.current, { zoomControl: true, attributionControl: true }).setView(CENTRO, 13)
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 19,
          attribution: 'Imagens © Esri'
        }).addTo(map)
        map.on('click', (e: LT.LeafletMouseEvent) => setPts(p => [...p, [e.latlng.lat, e.latlng.lng]]))
        mapRef.current = map
      })
      .catch(() => setErro('Não foi possível carregar o mapa. Informe a localização no campo de texto.'))
    return () => {
      vivo = false
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const L = LRef.current
    const map = mapRef.current
    if (!L || !map) return
    layers.current.marks.forEach(m => m.remove())
    layers.current.poly?.remove()
    layers.current.marks = pts.map(p => L.circleMarker(p, { radius: 6, color: '#fff', weight: 2, fillColor: '#5bd14a', fillOpacity: 1 }).addTo(map))
    if (pts.length >= 3) layers.current.poly = L.polygon(pts, { color: '#5bd14a', weight: 3, fillOpacity: 0.25 }).addTo(map)
    const area = areaGeo(pts)
    const c = pts.length ? ([pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length] as [number, number]) : undefined
    onChange({ ponto: c, areaM2: area || undefined, vertices: pts.length })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pts])

  const minhaLocalizacao = () => {
    if (!navigator.geolocation) return setErro('Este aparelho não informa a localização.')
    navigator.geolocation.getCurrentPosition(
      pos => {
        const p: [number, number] = [pos.coords.latitude, pos.coords.longitude]
        mapRef.current?.setView(p, 17)
        setPts([p])
      },
      () => setErro('Não foi possível pegar sua localização. Toque no mapa para marcar.')
    )
  }

  const area = areaGeo(pts)
  return (
    <div className='mapa'>
      <div ref={host} className='mapa__tela' />
      <div className='mapa__barra'>
        <p>{pts.length === 0 ? 'Toque no mapa para marcar o local. Marque 3 ou mais cantos para calcular a área.' : pts.length < 3 ? `${pts.length} ponto(s) marcado(s). Continue marcando os cantos para calcular a área.` : `Área desenhada: ${fmtArea(area)}`}</p>
        <div>
          <button type='button' onClick={minhaLocalizacao}>
            Estou no local
          </button>
          <button type='button' onClick={() => setPts(p => p.slice(0, -1))} disabled={!pts.length}>
            Desfazer
          </button>
          <button type='button' onClick={() => setPts([])} disabled={!pts.length}>
            Limpar
          </button>
        </div>
      </div>
      {erro && <p className='mapa__erro'>{erro}</p>}
    </div>
  )
}
