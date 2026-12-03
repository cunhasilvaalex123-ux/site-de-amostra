import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import GeoformaHero from './components/geoforma/demo'

// Standalone GEOFORMA hero, without the router: for previews hosted at any path (npm run build:preview)
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GeoformaHero />
  </StrictMode>,
)
