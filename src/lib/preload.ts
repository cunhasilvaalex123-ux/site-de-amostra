import { stillSrc, stills, video } from '../content/media'
import { isCompactViewport } from './motion'

export type Stage = 'type' | 'image' | 'film' | 'ready'
export interface PreloadResult {
  heroVideoUrl: string
}

const FONT_UNIT = 60_000 // nominal byte weight per font face (woff2 ~ 20–90 KB)
const FONTS = ['400 1em "Instrument Serif"', 'italic 400 1em "Instrument Serif"', '400 1em "Inter Tight Variable"', '400 1em "IBM Plex Mono"']

async function fetchWithProgress(url: string, expected: number, onBytes: (n: number) => void, signal: AbortSignal) {
  const res = await fetch(url, { signal })
  if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`)
  const reader = res.body.getReader()
  const chunks: Uint8Array[] = []
  let got = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    chunks.push(value)
    got += value.byteLength
    onBytes(Math.min(got, expected))
  }
  onBytes(expected)
  return new Blob(chunks as BlobPart[], { type: res.headers.get('content-type') ?? 'application/octet-stream' })
}

/**
 * Loads ONLY the assets the first screen needs (fonts, hero poster, hero film)
 * and reports true byte progress. Everything else is loaded on demand later.
 */
export async function preloadEssentials(onProgress: (ratio: number, stage: Stage) => void, signal: AbortSignal): Promise<PreloadResult> {
  const compact = isCompactViewport()
  const heroSrc = compact ? video.hero.src.compact : video.hero.src.desktop
  const heroBytes = compact ? video.hero.bytes.compact : video.hero.bytes.desktop
  const posterUrl = stillSrc(stills.heroFirst, compact ? 640 : 1280, 'webp')
  const posterBytes = compact ? 64_722 : 163_158

  const total = FONTS.length * FONT_UNIT + posterBytes + heroBytes
  const done = { fonts: 0, poster: 0, film: 0 }
  let stage: Stage = 'type'
  const emit = () => onProgress((done.fonts + done.poster + done.film) / total, stage)

  const fonts = Promise.all(
    FONTS.map((f) =>
      document.fonts
        .load(f)
        .catch(() => undefined)
        .then(() => {
          done.fonts += FONT_UNIT
          emit()
        }),
    ),
  )
  await fonts
  stage = 'image'
  emit()
  await fetchWithProgress(posterUrl, posterBytes, (n) => ((done.poster = n), emit()), signal).catch(() => (done.poster = posterBytes))
  stage = 'film'
  emit()
  let heroVideoUrl = heroSrc
  try {
    const blob = await fetchWithProgress(heroSrc, heroBytes, (n) => ((done.film = n), emit()), signal)
    heroVideoUrl = URL.createObjectURL(blob.type.startsWith('video') ? blob : new Blob([blob], { type: 'video/mp4' }))
  } catch {
    done.film = heroBytes // fall back to letting the <video> stream it
  }
  stage = 'ready'
  emit()
  return { heroVideoUrl }
}
