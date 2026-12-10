import type { SceneKind } from './core'
import * as aereo from './aereo.hud'
import * as georreferenciamento from './georreferenciamento.hud'
import * as topografia from './topografia.hud'
import * as batimetria from './batimetria.hud'
import * as hibrido from './hibrido.hud'
import * as laser from './laser.hud'

/**
 * Leituras ao vivo (HUD) de cada cena, calculadas do mesmo progresso da rolagem que move a cena 3D.
 * Fica fora dos módulos 3D para não carregar o three.js antes da hora.
 *  STOPS: onde cada passo do texto começa (0 a 1), um por passo
 *  hud(p): as leituras [rótulo, valor] e o selo final (texto vazio = sem selo)
 */
export type Hud = { readouts: [string, string][]; stamp: string }
export type HudModule = { STOPS: number[]; hud: (p: number) => Hud }

export const HUDS: Record<SceneKind, HudModule> = { topografia, georreferenciamento, aereo, batimetria, hibrido, laser }

export const fmtN = (v: number, d = 0) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d })
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x))
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
