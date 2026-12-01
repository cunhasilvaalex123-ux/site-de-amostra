import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../sections/Hero'
import { CinematicSequence } from '../components/video/CinematicSequence'
import { Instrument } from '../sections/Instrument'
import { Layers } from '../sections/Layers'
import { Implantation } from '../sections/Implantation'
import { Archive } from '../sections/Archive'
import { ServicesIndex } from '../sections/ServicesIndex'
import { Closing } from '../sections/Closing'
import { Footer } from '../sections/Footer'
import { useSmoothScroll } from '../lib/smooth-scroll'
import { ScrollTrigger } from '../lib/gsap'
import { usePageMeta } from '../lib/usePageMeta'
import { company } from '../config/company'

export default function Home({ heroUrl, started }: { heroUrl: string | null; started: boolean }) {
  const location = useLocation()
  const scroll = useSmoothScroll()
  usePageMeta(company.descriptor, 'Topografia, agrimensura, levantamento aéreo e arquitetura — uma leitura técnica do território, do primeiro ponto ao último traço.')

  // Arriving from another page with a target section (map menu / footer)
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo ?? (location.hash ? location.hash.slice(1) : null)
    if (!target || !started) return
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh()
      scroll.scrollTo(`#${target}`, { immediate: true, offset: 2 })
    }, 80)
    return () => window.clearTimeout(t)
  }, [location, started, scroll])

  return (
    <main id="main">
      <Hero videoUrl={heroUrl} started={started} />
      <CinematicSequence />
      <Instrument />
      <Layers />
      <Implantation />
      <Archive />
      <ServicesIndex />
      <Closing />
      <Footer />
    </main>
  )
}
