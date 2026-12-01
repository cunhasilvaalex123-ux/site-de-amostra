/**
 * Back-pressured seeking for scroll-driven playback: never issues a new seek
 * while one is in flight, and always converges on the latest target.
 * Works on derivatives encoded with a short GOP (see scripts/build-media.sh).
 */
export function createScrubber(video: HTMLVideoElement) {
  let target = 0
  let busy = false
  let disposed = false

  const seek = () => {
    if (disposed || video.readyState < 1) return
    if (Math.abs(video.currentTime - target) < 1 / 60) {
      busy = false
      return
    }
    busy = true
    video.currentTime = target
  }
  const onSeeked = () => {
    busy = false
    if (Math.abs(video.currentTime - target) > 1 / 48) seek()
  }
  const onMeta = () => seek()
  video.addEventListener('seeked', onSeeked)
  video.addEventListener('loadedmetadata', onMeta)

  return {
    set(t: number) {
      const d = Number.isFinite(video.duration) ? video.duration - 0.04 : t
      target = Math.max(0, Math.min(t, d))
      if (!busy) seek()
    },
    dispose() {
      disposed = true
      video.removeEventListener('seeked', onSeeked)
      video.removeEventListener('loadedmetadata', onMeta)
    },
  }
}

/** iOS only paints a frame after playback has started once. Muted inline play is allowed. */
export function primeVideo(video: HTMLVideoElement) {
  const p = video.play()
  if (p) p.then(() => video.pause()).catch(() => undefined)
}
