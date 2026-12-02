import { mediaUrl, type FilmId } from './media'

/**
 * Hero playlist — plays in order, forever (1 → 2 → 1 → …).
 * To add a video: encode its files into public/videos/hero/ (see scripts/build-media.sh)
 * and append one entry here. Nothing else needs to change.
 */
export interface HeroItem {
  id: string
  film: FilmId
  label: string
  sources: {
    /** VP9, desktop (preferred where supported) */
    webm?: string
    /** H.264, desktop — universal fallback */
    mp4: string
    /** H.264, light version for phones (≤ 768 px) */
    mp4Mobile: string
  }
  /** Expected bytes per variant: lets the loader report real progress */
  bytes: { webm?: number; mp4: number; mp4Mobile: number }
  poster: string
  /** Keeps the main subject in frame when the video is cropped by object-fit: cover */
  objectPosition: string
}

const v = (n: number, file: string) => mediaUrl(`videos/hero/hero-${n}-${file}`)

export const heroPlaylist: HeroItem[] = [
  {
    id: 'hero-1',
    film: 'f694',
    label: 'Engenharia geoespacial',
    sources: { webm: v(1, '1080.webm'), mp4: v(1, '1080.mp4'), mp4Mobile: v(1, '720.mp4') },
    bytes: { webm: 3450100, mp4: 5562449, mp4Mobile: 2472992 },
    poster: v(1, 'poster.webp'),
    objectPosition: '50% 50%',
  },
  {
    id: 'hero-2',
    film: '1f31',
    label: 'Levantamento topográfico',
    sources: { webm: v(2, '1080.webm'), mp4: v(2, '1080.mp4'), mp4Mobile: v(2, '720.mp4') },
    bytes: { webm: 3250045, mp4: 4741068, mp4Mobile: 2029570 },
    poster: v(2, 'poster.webp'),
    objectPosition: '50% 45%',
  },
]
