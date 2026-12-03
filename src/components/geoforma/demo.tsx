import { useEffect, useRef, useState } from 'react'
import { Crosshair, Cuboid, Drone, LandPlot, Satellite, Triangle } from 'lucide-react'
import Forge from '@/components/ui/forge-hardware-hero'
import FlooLandingScroll from '@/components/ui/floo-landing-scroll'
import ContourFlow from './contour-flow'
import Stats from './stats'
import Terrain3D from './terrain-3d'
import BeforeAfter from './before-after'
import Timeline from './timeline'
import Services from './services/services'
import ContactFooter from './contact-footer'
import type { ForgeProps } from '@/components/ui/forge-hardware-hero'
import { BOARD_SRC, BOARD_SRC_SMALL, TOOL_BOX, TOOL_SRC } from './assets'
import fieldSky from './field/sky.webp'
import fieldGrass from './field/grass.webp'
import fieldRock from './field/rock.webp'
import fieldRockFg from './field/rockfg.webp'

import archivoLatin from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url'
import archivoLatinExt from '@fontsource-variable/archivo/files/archivo-latin-ext-wdth-normal.woff2?url'
import geistMonoLatin from '@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff2?url'
import geistMonoLatin500 from '@fontsource/geist-mono/files/geist-mono-latin-500-normal.woff2?url'
import interLatin from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url'
import newsreaderLatin from '@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2?url'
import jetbrainsLatin from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2?url'

/**
 * GEOFORMA demo: the original Forge hero with the GEOFORMA brand, Portuguese copy and a survey-equipment bench.
 * The fonts (Archivo variable, Geist Mono) are bundled from @fontsource under the family names the component
 * expects; the bench photo and the instrument cut-outs are rendered by scripts/geoforma-bench (npm run bench:render)
 * and embedded as base64, like the original demo.
 * Requires: motion, lucide-react
 */

const LATIN = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'

const FONT_CSS = `@font-face {
  font-family: 'Archivo';
  font-style: normal;
  font-weight: 400 800;
  font-stretch: 100% 125%;
  font-display: swap;
  src: url(${archivoLatin}) format('woff2');
  unicode-range: ${LATIN};
}

@font-face {
  font-family: 'Archivo';
  font-style: normal;
  font-weight: 400 800;
  font-stretch: 100% 125%;
  font-display: swap;
  src: url(${archivoLatinExt}) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

@font-face {
  font-family: 'Geist Mono';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(${geistMonoLatin}) format('woff2');
  unicode-range: ${LATIN};
}

@font-face {
  font-family: 'Geist Mono';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(${geistMonoLatin500}) format('woff2');
  unicode-range: ${LATIN};
}

@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url(${interLatin}) format('woff2');
  unicode-range: ${LATIN};
}

@font-face {
  font-family: 'Newsreader';
  font-style: normal;
  font-weight: 200 800;
  font-display: swap;
  src: url(${newsreaderLatin}) format('woff2');
  unicode-range: ${LATIN};
}

@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(${jetbrainsLatin}) format('woff2');
  unicode-range: ${LATIN};
}
`

const categories: NonNullable< ForgeProps['categories'] > = {
  stations: { label: 'Estações totais', icon: Crosshair, href: '#estacoes-totais', blurb: 'Estações totais e teodolitos.' },
  gnss: { label: 'GNSS e RTK', icon: Satellite, href: '#gnss-rtk', blurb: 'Receptores, coletoras e software.' },
  levels: { label: 'Níveis e miras', icon: 'ruler', href: '#niveis', blurb: 'Níveis automáticos e miras.' },
  mapping: { label: 'Drones e scanner', icon: Drone, href: '#drones-scanner', blurb: 'Drones de mapeamento e scanner 3D.' },
  accessories: { label: 'Acessórios de campo', icon: Triangle, href: '#acessorios', blurb: 'Tripés, prismas e bastões.' }
}

const tools: NonNullable< ForgeProps['tools'] > = {
  tripod: { name: 'Tripé de alumínio', category: 'accessories', href: '#tripe', box: TOOL_BOX.tripod, image: TOOL_SRC.tripod },
  staff: { name: 'Mira telescópica', category: 'levels', href: '#mira', box: TOOL_BOX.staff, image: TOOL_SRC.staff },
  theodolite: { name: 'Teodolito', category: 'stations', href: '#teodolito', box: TOOL_BOX.theodolite, image: TOOL_SRC.theodolite },
  totalstation: { name: 'Estação total', category: 'stations', href: '#estacao-total', box: TOOL_BOX.totalstation, image: TOOL_SRC.totalstation },
  gnss: { name: 'Receptor GNSS RTK', category: 'gnss', href: '#receptor-gnss', box: TOOL_BOX.gnss, image: TOOL_SRC.gnss },
  drone: { name: 'Drone de mapeamento', category: 'mapping', href: '#drone', box: TOOL_BOX.drone, image: TOOL_SRC.drone },
  level: { name: 'Nível automático', category: 'levels', href: '#nivel-automatico', box: TOOL_BOX.level, image: TOOL_SRC.level },
  prism: { name: 'Prisma topográfico', category: 'accessories', href: '#prisma', box: TOOL_BOX.prism, image: TOOL_SRC.prism },
  collector: { name: 'Coletora de dados', category: 'gnss', href: '#coletora', box: TOOL_BOX.collector, image: TOOL_SRC.collector },
  scanner: { name: 'Scanner a laser 3D', category: 'mapping', href: '#scanner-3d', box: TOOL_BOX.scanner, image: TOOL_SRC.scanner },
  laptop: { name: 'Notebook de campo', category: 'mapping', href: '#notebook', box: TOOL_BOX.laptop, image: TOOL_SRC.laptop }
}

// Each tab is a survey service: the instruments it needs lift off the bench and the headline says what the client gets
const projects: NonNullable< ForgeProps['projects'] > = [
  { id: 'all', label: 'Todos', icon: 'layout-grid', tools: [], title: ['Precisão', 'em Cada', 'Ponto.'] },
  { id: 'boundary', label: 'Divisas', icon: LandPlot, tools: ['totalstation', 'theodolite', 'prism', 'tripod', 'collector', 'gnss'], title: ['Limites', 'Definidos', 'no Marco.'] },
  { id: 'leveling', label: 'Nivelamento', icon: 'ruler', tools: ['level', 'staff', 'tripod', 'collector'], title: ['Cotas', 'Exatas', 'no Terreno.'] },
  { id: 'aerial', label: 'Mapeamento', icon: Drone, tools: ['drone', 'gnss', 'collector', 'laptop'], title: ['O Terreno', 'Visto de', 'Cima.'] },
  { id: 'scan', label: 'Scanner 3D', icon: Cuboid, tools: ['scanner', 'tripod', 'prism', 'gnss', 'laptop'], title: ['Cada', 'Superfície', 'em 3D.'] }
]

// The original skips the forging splash below 1024px; GEOFORMA plays it at every width, so the
// wordmark is sized to fit narrow screens and the artifact viewer as well
const SPLASH_CSS = `@media (max-width: 1023.98px) {
  .fg-root .fg-splash-word { font-size: min(12.6vw, 140px); }
}
@media (max-width: 640px) {
  .fg-root .fg-splash p { width: 88vw; white-space: normal; text-align: center; line-height: 2; }
}`

// The preview renderer photographs the page right after load with ?capture=1; it gets the settled hero (no splash, no entrance)
const isCapture = () => typeof window !== 'undefined' && /[?&]capture=1/.test(window.location.search)

/**
 * The forge is only struck once the page is idle: the bench photo and the instrument cut-outs are decoded, the
 * brand font is in and the tab is visible. Otherwise a phone is still decoding the embedded images while the
 * letters are struck, and the strikes stutter past instead of landing one by one. Until then the page shows the
 * splash's own dark background, so nothing visibly changes.
 */
const decode = (src: string) => {
  const image = new Image()

  image.src = src

  return image.decode().catch(() => undefined)
}

const whenVisible = () =>
  document.visibilityState === 'visible'
    ? Promise.resolve()
    : new Promise< void >(resolve => {
        const handle = () => {
          if (document.visibilityState !== 'visible') return
          document.removeEventListener('visibilitychange', handle)
          resolve()
        }

        document.addEventListener('visibilitychange', handle)
      })

// In an embedded viewer the page can load while its frame is still hidden or off screen, and a splash
// that plays there is over before anyone sees it: wait until the frame actually shows on the screen
const whenOnScreen = (el: Element | null) =>
  !el || typeof IntersectionObserver === 'undefined'
    ? Promise.resolve()
    : new Promise< void >(resolve => {
        const io = new IntersectionObserver(entries => {
          if (!entries.some(entry => entry.isIntersecting)) return
          io.disconnect()
          resolve()
        })

        io.observe(el)
      })

const usePageReady = (skip: boolean) => {
  const [ready, setReady] = useState(skip)
  const gateRef = useRef< HTMLDivElement >(null)

  useEffect(() => {
    if (ready) return

    let done = false
    const finish = () => {
      if (done) return
      done = true
      // One more frame after the heavy work, so the first strike lands on a quiet main thread
      requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)))
    }

    const assets = Promise.all([
      decode(BOARD_SRC_SMALL),
      decode(BOARD_SRC),
      ...Object.values(TOOL_SRC).map(decode),
      document.fonts.load('800 100px Archivo').catch(() => undefined),
      document.fonts.load('400 11px "Geist Mono"').catch(() => undefined)
    ])

    // Slow devices wait at most this long for the images; being seen is always waited for
    const enough = new Promise< void >(resolve => window.setTimeout(resolve, 4000))

    Promise.race([assets, enough])
      .then(whenVisible)
      .then(() => whenOnScreen(gateRef.current))
      .then(finish)
  }, [ready])

  return [ready, gateRef] as const
}

// The forge struck letter by letter at a steadier pace than the original's defaults, so each blow reads on its own
const SPLASH: ForgeProps['splash'] = { skipBelow: 0, firstStrike: 0.55, strikeEvery: 0.24, hold: 0.85, flight: 1.05 }

export default function Demo() {
  const [capture] = useState(isCapture)
  const [still] = useState(() => capture || (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches))
  const [ready, gateRef] = usePageReady(capture)

  // The font faces are declared from the first render, so they load while the images decode
  if (!ready)
    return (
      <>
        <style>{FONT_CSS + SPLASH_CSS}</style>
        <div ref={gateRef} aria-hidden style={{ minHeight: '100dvh', background: '#141414' }} />
      </>
    )

  return (
    <>
      <style>{FONT_CSS + SPLASH_CSS}</style>
      <Forge
        reducedMotion={capture ? true : undefined}
        splash={SPLASH}
        brand={{ name: 'GEOFORMA', href: '#' }}
        nav={{
          links: [
            { label: 'Serviços', href: '#servicos' },
            { label: 'Equipamentos', href: '#equipamentos', menu: true },
            { label: 'Projetos', href: '#projetos' },
            { label: 'Sobre', href: '#sobre' },
            { label: 'Contato', href: '#contato' }
          ],
          search: { action: '#busca', placeholder: 'Buscar serviços, equipamentos…' },
          account: { label: 'Área do cliente', href: '#area-do-cliente' },
          cart: { label: 'Orçamento', href: '#orcamento' },
          frostAfter: 12
        }}
        copy={{
          eyebrow: 'Topografia • Agrimensura • Geotecnologia',
          subtext: 'Levantamento topográfico, georreferenciamento e mapeamento aéreo com equipamentos calibrados e ART em cada entrega — do primeiro marco à planta final.',
          primary: { label: 'Solicitar orçamento', href: '#orcamento' },
          secondary: { label: 'Ver serviços', href: '#servicos' },
          picker: 'Qual é o seu levantamento?',
          hint: 'Toque em um equipamento para incluir ou remover',
          trust: ['Com ART', 'Calibração em dia', 'Suporte técnico']
        }}
        categories={categories}
        categoryOrder={['stations', 'gnss', 'levels', 'mapping', 'accessories']}
        tools={tools}
        projects={projects}
        defaultProject='all'
        boardImage={{
          large: BOARD_SRC,
          small: BOARD_SRC_SMALL,
          width: 1600,
          height: 1066,
          alt: 'Bancada com estação total, teodolito, receptor GNSS, drone de mapeamento, nível automático, mira, tripé, prisma, coletora de dados, scanner a laser e notebook de campo organizados sobre uma planta topográfica'
        }}
      />
      {/* The scroll story below the hero: from the field to the office, on the page's own scroll */}
      <FlooLandingScroll still={still} images={{ sky: fieldSky, grass: fieldGrass, rock: fieldRock, rockfg: fieldRockFg }} />
      <Stats />
      <Terrain3D />
      <BeforeAfter />
      <Timeline />
      <Services />
      {/* Closing: the message for the audience, over particles that flow along the contours of a living terrain */}
      <ContourFlow
        eyebrow='Topografia • Agrimensura • Geotecnologia'
        lines={['Toda grande obra', 'começa com um', 'ponto bem medido.']}
        accent={2}
        caption='Antes do concreto, da estrada e da colheita, alguém mediu o chão. A gente transforma território em decisão — e é isso que fica de pé.'
      />
      <ContactFooter />
    </>
  )
}
