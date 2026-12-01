import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { useGo } from '../../lib/transition'
import { toHref } from '../../lib/href'

/** Internal link that runs the site transition. Still a real <a href> (works with new-tab / no-JS semantics). */
export function Link({ to, onClick, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const go = useGo()
  const href = toHref(to)
  return (
    <a
      href={href}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        go(to)
      }}
      {...rest}
    />
  )
}
