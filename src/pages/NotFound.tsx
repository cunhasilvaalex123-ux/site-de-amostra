import { Link } from '../components/nav/Link'
import s from './Pages.module.css'

export default function NotFound() {
  return (
    <main id="main" className={s.nf}>
      <p className="mono muted">Erro 404 · ponto fora do mapa</p>
      <h1 className="display" style={{ fontSize: 'var(--t-xl)' }}>
        Esta coordenada <em>não existe.</em>
      </h1>
      <Link to="/" className="mono" style={{ borderBottom: '1px solid var(--ember)', justifySelf: 'center', padding: '6px 0' }}>
        Voltar ao início
      </Link>
    </main>
  )
}
