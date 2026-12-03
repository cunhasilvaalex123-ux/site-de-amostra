import { lazy, Suspense } from 'react'
import { useLocation } from 'react-router-dom'
import GeoformaHero from './components/geoforma/demo'

// The previous experience and its routes load only when one of them is visited
const LegacyApp = lazy(() => import('./LegacyApp'))

/**
 * The site opens on the GEOFORMA hero, which brings its own nav, splash and window light, so it renders
 * without the legacy chrome. The previous opening experience stays available at /versao-anterior.
 */
export default function App() {
  const { pathname } = useLocation()
  if (pathname === '/') return <GeoformaHero />
  return (
    <Suspense fallback={<div style={{ minHeight: '100svh' }} />}>
      <LegacyApp />
    </Suspense>
  )
}
