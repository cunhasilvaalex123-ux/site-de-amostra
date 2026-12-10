import type { SceneCtx, Updater } from './core'

// Provisório: substituído pela cena definitiva
export async function build(ctx: SceneCtx): Promise<Updater> {
  await ctx.terrain()
  return (p, _t) => {
    ctx.camera.position.set(Math.sin(p * 2) * 130, 80, Math.cos(p * 2) * 130)
    ctx.camera.lookAt(0, 0, 0)
  }
}
