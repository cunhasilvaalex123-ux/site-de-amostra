import { Hotspots, type Hotspot } from '../components/media/Hotspots'
import { Lines } from '../components/ui/Lines'
import { stills, timecode } from '../content/media'
import s from './Sections.module.css'

// Positions are % of the still frame (f694 @ 00:02:22), placed on the visible equipment.
const POINTS: Hotspot[] = [
  { id: 'estacao', x: 47, y: 30, title: 'Estação total', text: 'Mede ângulos horizontais e verticais e a distância até um prisma ou superfície. Com esses três valores, cada ponto visado ganha coordenadas tridimensionais.' },
  { id: 'tripe', x: 48.6, y: 54, title: 'Tripé e base nivelante', text: 'Dão estabilidade e permitem centrar e nivelar o instrumento exatamente sobre o ponto de referência no solo — condição para leituras consistentes.' },
  { id: 'gnss', x: 86, y: 14, title: 'Receptor GNSS no bastão', text: 'Recebe sinais de constelações de satélites para determinar posição. É usado para georreferenciar o levantamento e implantar pontos de apoio.' },
  { id: 'obra', x: 19, y: 52, title: 'Canteiro ao fundo', text: 'Em obras, o levantamento orienta terraplenagem e locação: o que está desenhado no projeto precisa chegar ao terreno no lugar certo.' },
]

export function Instrument() {
  return (
    <section id="instrumento" data-dest="instrumento" className={`${s.section} ${s.instrument}`} aria-labelledby="inst-title">
      <header className={s.head}>
        <p className="mono">
          <span className={s.idx}>07</span> Instrumento
        </p>
        <Lines id="inst-title" className={`display ${s.h2}`} lines={['Cada equipamento', 'tem uma função', 'precisa.']} emphasis={2} />
        <p className={s.lede}>Toque ou passe o cursor sobre os pontos para entender o papel de cada elemento em um levantamento de campo.</p>
      </header>
      <Hotspots
        still={stills.fieldCrew}
        points={POINTS}
        caption={`Quadro do filme f694 · ${timecode(stills.fieldCrew.time)}. Explicações técnicas gerais, não específicas do equipamento retratado.`}
      />
    </section>
  )
}
