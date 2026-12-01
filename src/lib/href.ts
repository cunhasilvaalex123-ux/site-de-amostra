/** Real href for an internal destination ('/path', '#section', '/path#section'), matching the active router. */
export function toHref(to: string) {
  const [p, hash] = to.split('#')
  const path = p || '/'
  if (import.meta.env.VITE_ROUTER === 'hash') return `#${path}`
  return hash ? `${path}#${hash}` : path
}
