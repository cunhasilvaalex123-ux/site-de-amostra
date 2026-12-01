import { Lines } from '../components/ui/Lines'
import { TerrainLab } from '../components/lab/TerrainLab'
import { Footer } from '../sections/Footer'
import { usePageMeta } from '../lib/usePageMeta'
import s from './Pages.module.css'

export default function Lab() {
  usePageMeta('Laboratório de terreno', 'Experimente como curvas de nível, cotas e perfis descrevem um relevo — em uma superfície sintética interativa.')
  return (
    <main id="main" data-dest="laboratorio">
      <section className={s.labHead} aria-labelledby="lab-h1">
        <p className={`mono ${s.kicker}`}>
          <span>11</span> Laboratório
        </p>
        <Lines as="h1" id="lab-h1" play className={`display ${s.h1sm}`} lines={['Leia um relevo', 'como um topógrafo.']} emphasis={1} delay={0.3} />
        <p className={s.openLede}>
          Ajuste a quantidade de curvas e o caráter do terreno, marque pontos e trace perfis. Curvas próximas indicam encostas íngremes; curvas espaçadas, terreno suave — o mesmo princípio usado em qualquer planta topográfica.
        </p>
      </section>
      <section className={s.labBody} aria-label="Superfície interativa">
        <TerrainLab />
      </section>
      <Footer />
    </main>
  )
}
