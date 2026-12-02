import { heroPlaylist } from '../content/heroPlaylist'
import { pickSource } from './heroVideoPlaylist'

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
  // Only the FIRST hero video is essential; the second loads once the first is playing.
  const compact = window.matchMedia('(max-width: 768px)').matches
  const first = heroPlaylist[0]
  const { url: heroSrc, bytes: heroBytes } = pickSource(first, compact)
  const posterUrl = first.poster
  const posterBytes = 174_426
  const reducedOrSaver = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData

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
  // Warm the HTTP cache with the first video (real byte progress); the player then requests the same URL.
  if (!reducedOrSaver) await fetchWithProgress(heroSrc, heroBytes, (n) => ((done.film = n), emit()), signal).catch(() => (done.film = heroBytes))
  else done.film = heroBytes
  const heroVideoUrl = heroSrc
  stage = 'ready'
  emit()
  return { heroVideoUrl }
}
