import { ContourField } from '../components/topo/ContourField'
import { Link } from '../components/nav/Link'
import { Lines } from '../components/ui/Lines'
import s from './Sections.module.css'

export function Closing() {
  return (
    <section className={s.closing} aria-labelledby="close-title">
      <ContourField seed={88} levels={26} className={s.closingField} />
      <div className={s.closingBody}>
        <p className="mono">Próximo passo</p>
        <Lines id="close-title" className={`display ${s.mega}`} lines={['Comece', 'pelo terreno.']} emphasis={1} />
        <div className={s.closingActions}>
          <Link to="/servicos" className={s.btnPrimary}>
            Configurar meu projeto →
          </Link>
          <Link to="/servicos/nao-sei" className={s.btnGhost}>
            Não sei qual serviço preciso
          </Link>
        </div>
      </div>
    </section>
  )
}
