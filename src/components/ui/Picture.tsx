import type { CSSProperties } from 'react'
import { stillSrc, type Still } from '../../content/media'

interface Props {
  still: Still
  className?: string
  sizes?: string
  priority?: boolean
  style?: CSSProperties
  alt?: string
}

/** Responsive still with WebP + JPEG fallback, intrinsic 16:9 to prevent layout shift. */
export function Picture({ still, className, sizes = '100vw', priority = false, style, alt }: Props) {
  const set = (ext: 'webp' | 'jpg') => `${stillSrc(still, 640, ext)} 640w, ${stillSrc(still, 1280, ext)} 1280w`
  return (
    <picture>
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        className={className}
        style={style}
        src={stillSrc(still, 1280, 'jpg')}
        srcSet={set('jpg')}
        sizes={sizes}
        width={1280}
        height={720}
        alt={alt ?? still.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
      />
    </picture>
  )
}
