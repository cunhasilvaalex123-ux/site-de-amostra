import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Loader } from './components/Loader'
import { Header } from './components/nav/Header'
import { Altimeter } from './components/nav/Altimeter'
import { Cursor } from './components/Cursor'
import { TransitionProvider } from './lib/transition'
import { ScrollTrigger } from './lib/gsap'
import { useSmoothScroll } from './lib/smooth-scroll'
import Home from './pages/Home'

// Secondary routes are code-split so the opening experience stays light.
const Services = lazy(() => import('./pages/Services'))
const ServiceQuote = lazy(() => import('./pages/ServiceQuote'))
const Lab = lazy(() => import('./pages/Lab'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** The previous opening experience (loader, header, altimeter, cursor and its routes), now served from /versao-anterior. */
export default function LegacyApp() {
  const [ready, setReady] = useState(false)
  const scroll = useSmoothScroll()
  const { pathname } = useLocation()

  // The loader only warms the cache for the first hero video; nothing to hand over.
  const onReady = useCallback(() => undefined, [])
  const onDone = useCallback(() => {
    setReady(true)
    scroll.start()
  }, [scroll])

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (!ready) scroll.stop()
  }, [ready, scroll])

  // Re-measure triggers after route content mounts and after fonts settle
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 250)
    return () => window.clearTimeout(t)
  }, [pathname, ready])

  return (
    <TransitionProvider>
      <a href="#main" className="skip-link">
        Pular para o conteúdo
      </a>
      {!ready && <Loader onReady={onReady} onDone={onDone} />}
      <Header />
      <Altimeter />
      <Cursor />
      <Suspense fallback={<div style={{ minHeight: '100svh' }} />}>
        <Routes>
          <Route path="/versao-anterior" element={<Home started={ready} />} />
          <Route path="/servicos" element={<Services />} />
          <Route path="/servicos/:slug" element={<ServiceQuote />} />
          <Route path="/laboratorio" element={<Lab />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </TransitionProvider>
  )
}
