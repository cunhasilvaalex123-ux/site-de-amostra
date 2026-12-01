/**
 * Media manifest. Every derivative points back to its untouched original in
 * media-source/video (see MEDIA-MANIFEST.md). Byte sizes are used by the loader
 * to report REAL download progress.
 */
/** Public-folder prefix: '/' normally, './' in the static (relative) build. */
export const BASE: string = import.meta.env?.BASE_URL ?? '/'

/**
 * Optional host overrides for media URLs, keyed by public path (e.g. "media/video/clips/dtm.mp4").
 * A host that serves video from a dedicated store (such as an artifact asset store) sets
 * window.__MEDIA_URLS__ in an inline script before the app loads. Without it, files are
 * served from the site's own public folder.
 */
const overrides: Record<string, string> = (typeof window !== 'undefined' && (window as unknown as { __MEDIA_URLS__?: Record<string, string> }).__MEDIA_URLS__) || {}
export const mediaUrl = (path: string) => overrides[path] ?? `${BASE}${path}`

export type FilmId = 'f694' | '3a94' | '1f31'

export const films: Record<FilmId, { file: string; title: string; duration: number }> = {
  f694: { file: 'f694f7f9-cinematic-geospatial-engineering.mp4', title: 'Cinematic geospatial engineering', duration: 10.03 },
  '3a94': { file: '3a947a9a-surveyor-land-architecture.mp4', title: 'Surveyor surveying land and architecture', duration: 10.03 },
  '1f31': { file: '1f310cc2-advanced-topographic-surveying.mp4', title: 'Advanced topographic surveying', duration: 7.93 },
}

export interface VideoDerivative {
  film: FilmId
  /** in/out points in the ORIGINAL film (seconds) */
  in: number
  out: number
  src: { desktop: string; compact: string }
  bytes: { desktop: number; compact: number }
}

export const video = {
  /** Continuous hero loop: the complete f694 film (drone → field → instrument → model → architecture). */
  hero: {
    film: 'f694', in: 0, out: 10.0,
    src: { desktop: mediaUrl('media/video/hero-loop-f694-1280.mp4'), compact: mediaUrl('media/video/hero-loop-f694-960.mp4') },
    bytes: { desktop: 4883080, compact: 2219470 },
  },
  seqMain: {
    film: 'f694', in: 2.125, out: 10.0,
    src: { desktop: mediaUrl('media/video/seq-f694-1280.mp4'), compact: mediaUrl('media/video/seq-f694-960.mp4') },
    bytes: { desktop: 6039147, compact: 4583215 },
  },
  seqFinale: {
    film: '3a94', in: 6.75, out: 10.0,
    src: { desktop: mediaUrl('media/video/seq-3a94-1280.mp4'), compact: mediaUrl('media/video/seq-3a94-960.mp4') },
    bytes: { desktop: 2168088, compact: 1761631 },
  },
} satisfies Record<string, VideoDerivative>

export interface Still {
  id: string
  film: FilmId
  time: number
  alt: string
}

const S = (id: string, film: FilmId, time: number, alt: string): Still => ({ id, film, time, alt })

export const stills = {
  heroFirst: S('hero-first', 'f694', 0, 'Drone sobrevoando terreno ondulado com afloramentos rochosos ao entardecer'),
  heroHold: S('hero-hold', 'f694', 2.08, 'Drone sobre o terreno com curvas de nível alaranjadas sobrepostas à paisagem'),
  fieldCrew: S('field-crew', 'f694', 2.9, 'Topógrafa operando estação total sobre tripé enquanto colega segura bastão com receptor GNSS; obra ao fundo'),
  instrument: S('instrument', 'f694', 4.4, 'Close da estação total com lente objetiva e painel de controle, operadora ao lado'),
  lensHud: S('lens-hud', 'f694', 5.6, 'Lente da estação total com retículo e leitura de dados sobreposta (valores ilustrativos)'),
  contourModel: S('contour-model', 'f694', 7.4, 'Vista aérea de colinas cobertas por curvas de nível e anotações técnicas'),
  architectureHills: S('architecture-hills', 'f694', 9.95, 'Edifício contemporâneo implantado entre colinas, com acessos e paisagismo'),
  valleyRaw: S('valley-raw', '3a94', 0, 'Vale montanhoso visto do alto em luz de fim de tarde'),
  valleyContours: S('valley-contours', '3a94', 1.95, 'O mesmo vale com curvas de nível desenhadas sobre o relevo'),
  surveyorRidge: S('surveyor-ridge', '3a94', 3.0, 'Topógrafo ajustando estação total em uma encosta ao amanhecer'),
  lensContours: S('lens-contours', '3a94', 5.0, 'Lente de instrumento refletindo linhas topográficas'),
  houseContours: S('house-contours', '3a94', 7.0, 'Residência em encosta com curvas de nível sobre o terreno ao redor'),
  houseGnss: S('house-gnss', '3a94', 9.95, 'Profissional com receptor GNSS em primeiro plano diante de residência em encosta, névoa no vale'),
  droneDesert: S('drone-desert', '1f31', 0.1, 'Drone de mapeamento sobre relevo árido'),
  dtmDesert: S('dtm-desert', '1f31', 4.6, 'Relevo árido com modelo digital de terreno ilustrado: curvas e marcadores de pontos'),
  architectureDesert: S('architecture-desert', '1f31', 7.8, 'Edifício térreo contemporâneo com caminho de acesso em paisagem árida'),
} satisfies Record<string, Still>

/** Short looping clips that bring section imagery to life (960p, muted). */
export interface Clip {
  src: string
  film: FilmId
  in: number
  out: number
}
const C = (name: string, film: FilmId, a: number, b: number): Clip => ({ src: mediaUrl(`media/video/clips/${name}.mp4`), film, in: a, out: b })
export const clips = {
  valley: C('valley', '3a94', 0, 2.0),
  surveyor: C('surveyor', '3a94', 2.05, 4.25),
  lens: C('lens', '3a94', 4.35, 6.7),
  house: C('house', '3a94', 6.8, 10.0),
  dtm: C('dtm', '1f31', 3.35, 5.6),
  archDesert: C('arch-desert', '1f31', 6.4, 7.9),
  model: C('model', 'f694', 7.0, 8.3),
  drone: C('drone', 'f694', 0, 2.1),
} satisfies Record<string, Clip>

/** Scene labels along the hero film (original f694 time). */
export const heroScenes = [
  { at: 0, label: 'Levantamento aéreo', sub: 'VANT sobre o relevo' },
  { at: 2.17, label: 'Campo', sub: 'Estação total e GNSS' },
  { at: 3.7, label: 'Instrumento', sub: 'Leitura de ângulos e distâncias' },
  { at: 4.7, label: 'Medição', sub: 'Retículo e coordenadas (ilustrativas)' },
  { at: 6.6, label: 'Modelo digital', sub: 'Curvas de nível e MDT' },
  { at: 8.45, label: 'Projeto', sub: 'Arquitetura implantada no terreno' },
]

export const stillSrc = (s: Still, w: 640 | 1280 = 1280, ext: 'webp' | 'jpg' = 'webp') => `${BASE}media/stills/${s.id}-${w}.${ext}`
export const timecode = (t: number) => {
  const sec = Math.floor(t)
  const fr = Math.round((t - sec) * 24)
  return `00:${String(sec).padStart(2, '0')}:${String(fr).padStart(2, '0')}`
}
