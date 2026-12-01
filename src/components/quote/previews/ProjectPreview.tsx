import type { Answers, PreviewKind } from '../../../content/services/types'
import { TerrainPreview } from './TerrainPreview'
import { BoundaryPreview } from './BoundaryPreview'
import { ArchitecturePreview } from './ArchitecturePreview'
import { GeoPreview } from './GeoPreview'
import { BriefPreview } from './BriefPreview'
import s from './ProjectPreview.module.css'

const MAP = { terrain: TerrainPreview, boundary: BoundaryPreview, architecture: ArchitecturePreview, geo: GeoPreview, brief: BriefPreview }

/** Live, illustrative visual reflecting the visitor's answers. Never a measured output. */
export function ProjectPreview({ kind, answers, serviceName }: { kind: PreviewKind; answers: Answers; serviceName: string }) {
  const View = MAP[kind]
  return (
    <figure className={s.box}>
      <figcaption className={s.head}>
        <span className="mono">Prévia ao vivo</span>
        <span className="mono">{serviceName}</span>
      </figcaption>
      <div className={s.canvas}>
        <View answers={answers} />
      </div>
      <p className={`mono ${s.note}`}>Esquema ilustrativo gerado a partir das suas respostas — não representa medições do seu imóvel.</p>
    </figure>
  )
}
