/**
 * Media manifest. Every derivative points back to its untouched original in
 * media-source/video (see MEDIA-MANIFEST.md). Byte sizes are used by the loader
 * to report REAL download progress.
 */
/** Public-folder prefix: '/' normally, './' in the static (relative) build. */
export const BASE = import.meta.env.BASE_URL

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
  hero: {
    film: 'f694', in: 0, out: 2.125,
    src: { desktop: `${BASE}media/video/hero-f694-1280.mp4`, compact: `${BASE}media/video/hero-f694-960.mp4` },
    bytes: { desktop: 1643154, compact: 655589 },
  },
  seqMain: {
    film: 'f694', in: 2.125, out: 10.0,
    src: { desktop: `${BASE}media/video/seq-f694-1280.mp4`, compact: `${BASE}media/video/seq-f694-960.mp4` },
    bytes: { desktop: 6039147, compact: 4583215 },
  },
  seqFinale: {
    film: '3a94', in: 6.75, out: 10.0,
    src: { desktop: `${BASE}media/video/seq-3a94-1280.mp4`, compact: `${BASE}media/video/seq-3a94-960.mp4` },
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

export const stillSrc = (s: Still, w: 640 | 1280 = 1280, ext: 'webp' | 'jpg' = 'webp') => `${BASE}media/stills/${s.id}-${w}.${ext}`
export const timecode = (t: number) => {
  const sec = Math.floor(t)
  const fr = Math.round((t - sec) * 24)
  return `00:${String(sec).padStart(2, '0')}:${String(fr).padStart(2, '0')}`
}
