import { useSyncExternalStore } from 'react'

const mq = (q: string) => (typeof window !== 'undefined' ? window.matchMedia(q) : null)

function useMedia(query: string, server = false) {
  return useSyncExternalStore(
    (cb) => {
      const m = mq(query)
      m?.addEventListener('change', cb)
      return () => m?.removeEventListener('change', cb)
    },
    () => mq(query)?.matches ?? server,
    () => server,
  )
}

export const prefersReducedMotion = () => !!mq('(prefers-reduced-motion: reduce)')?.matches
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')
/** Fine pointer + hover = desktop-style interactions (cursor, hover previews). */
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)')
export const useIsCompact = () => useMedia('(max-width: 760px)')
export const isCompactViewport = () => !!mq('(max-width: 760px)')?.matches
