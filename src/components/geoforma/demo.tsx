import { useState } from 'react'
import { Crosshair, Cuboid, Drone, LandPlot, Satellite, Triangle } from 'lucide-react'
import Forge from '@/components/ui/forge-hardware-hero'
import type { ForgeProps } from '@/components/ui/forge-hardware-hero'
import { BOARD_SRC, BOARD_SRC_SMALL, TOOL_BOX, TOOL_SRC } from './assets'

import archivoLatin from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url'
import archivoLatinExt from '@fontsource-variable/archivo/files/archivo-latin-ext-wdth-normal.woff2?url'
import geistMonoLatin from '@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff2?url'
import geistMonoLatin500 from '@fontsource/geist-mono/files/geist-mono-latin-500-normal.woff2?url'

/**
 * GEOFORMA demo: the original Forge hero, unchanged, with the GEOFORMA brand and a survey-equipment bench.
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
`

const categories: NonNullable< ForgeProps['categories'] > = {
  stations: { label: 'Total Stations', icon: Crosshair, href: '#total-stations', blurb: 'Total stations and theodolites.' },
  gnss: { label: 'GNSS & RTK', icon: Satellite, href: '#gnss-rtk', blurb: 'Receivers, collectors and software.' },
  levels: { label: 'Levels & Staffs', icon: 'ruler', href: '#levels', blurb: 'Automatic levels and staffs.' },
  mapping: { label: 'Drones & Scanning', icon: Drone, href: '#drones-scanning', blurb: 'Mapping drones and laser scanners.' },
  accessories: { label: 'Field Accessories', icon: Triangle, href: '#accessories', blurb: 'Tripods, prisms and field kit.' }
}

const tools: NonNullable< ForgeProps['tools'] > = {
  tripod: { name: 'Survey Tripod', category: 'accessories', href: '#survey-tripod', box: TOOL_BOX.tripod, image: TOOL_SRC.tripod },
  staff: { name: 'Levelling Staff', category: 'levels', href: '#levelling-staff', box: TOOL_BOX.staff, image: TOOL_SRC.staff },
  theodolite: { name: 'Theodolite', category: 'stations', href: '#theodolite', box: TOOL_BOX.theodolite, image: TOOL_SRC.theodolite },
  totalstation: { name: 'Total Station', category: 'stations', href: '#total-station', box: TOOL_BOX.totalstation, image: TOOL_SRC.totalstation },
  gnss: { name: 'GNSS RTK Receiver', category: 'gnss', href: '#gnss-receiver', box: TOOL_BOX.gnss, image: TOOL_SRC.gnss },
  drone: { name: 'Mapping Drone', category: 'mapping', href: '#mapping-drone', box: TOOL_BOX.drone, image: TOOL_SRC.drone },
  level: { name: 'Automatic Level', category: 'levels', href: '#automatic-level', box: TOOL_BOX.level, image: TOOL_SRC.level },
  prism: { name: 'Survey Prism', category: 'accessories', href: '#survey-prism', box: TOOL_BOX.prism, image: TOOL_SRC.prism },
  collector: { name: 'Data Collector', category: 'gnss', href: '#data-collector', box: TOOL_BOX.collector, image: TOOL_SRC.collector },
  scanner: { name: '3D Laser Scanner', category: 'mapping', href: '#laser-scanner', box: TOOL_BOX.scanner, image: TOOL_SRC.scanner },
  laptop: { name: 'Field Workstation', category: 'mapping', href: '#field-workstation', box: TOOL_BOX.laptop, image: TOOL_SRC.laptop }
}

const projects: NonNullable< ForgeProps['projects'] > = [
  { id: 'all', label: 'All tools', icon: 'layout-grid', tools: [], title: ['Build', 'Better', 'Every Day.'] },
  { id: 'boundary', label: 'Boundary survey', icon: LandPlot, tools: ['totalstation', 'theodolite', 'prism', 'tripod', 'collector', 'gnss'], title: ['Mark the', 'Line,', 'Exactly.'] },
  { id: 'leveling', label: 'Level a site', icon: 'ruler', tools: ['level', 'staff', 'tripod', 'collector'], title: ['Read the', 'Ground', 'Level.'] },
  { id: 'aerial', label: 'Aerial mapping', icon: Drone, tools: ['drone', 'gnss', 'collector', 'laptop'], title: ['Map It', 'From', 'Above.'] },
  { id: 'scan', label: '3D scanning', icon: Cuboid, tools: ['scanner', 'tripod', 'prism', 'gnss', 'laptop'], title: ['Capture', 'Every', 'Surface.'] }
]

// The preview renderer photographs the page right after load with ?capture=1; it gets the settled hero (no splash, no entrance)
const isCapture = () => typeof window !== 'undefined' && /[?&]capture=1/.test(window.location.search)

export default function Demo() {
  const [capture] = useState(isCapture)

  return (
    <>
      <style>{FONT_CSS}</style>
      <Forge
        reducedMotion={capture ? true : undefined}
        brand={{ name: 'GEOFORMA', href: '#' }}
        nav={{
          links: [
            { label: 'Shop', href: '#shop' },
            { label: 'Categories', href: '#categories', menu: true },
            { label: 'Brands', href: '#brands' },
            { label: 'Deals', href: '#deals' },
            { label: 'Support', href: '#support' }
          ],
          search: { action: '#search', placeholder: 'Search tools, brands…' },
          account: { label: 'Account', href: '#account' },
          cart: { label: 'Cart', href: '#cart' },
          frostAfter: 12
        }}
        copy={{
          eyebrow: 'Topografia • Agrimensura • Geotecnologia',
          subtext: 'Quality tools, trusted brands, and everything you need to bring your ideas to life — at home or on the job.',
          primary: { label: 'Shop Tools', href: '#shop' },
          secondary: { label: 'Explore Categories', href: '#categories' },
          picker: 'What are you building?',
          hint: 'Tap any tool to add or remove it',
          trust: ['Trusted brands', 'Secure checkout', 'Expert support']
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
          alt: 'A workbench with a total station, theodolite, GNSS receiver, mapping drone, automatic level, levelling staff, tripod, prism, data collector, laser scanner and field laptop laid out in rows on a topographic survey sheet'
        }}
      />
    </>
  )
}
