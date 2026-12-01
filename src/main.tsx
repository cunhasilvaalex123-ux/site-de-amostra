import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import './lib/gsap'
import './index.css'
import { SmoothScrollProvider } from './lib/smooth-scroll'
import App from './App'

// Hash routing for the static build (no server rewrites needed); history routing otherwise.
const Router = import.meta.env.VITE_ROUTER === 'hash' ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <SmoothScrollProvider>
        <App />
      </SmoothScrollProvider>
    </Router>
  </StrictMode>,
)
