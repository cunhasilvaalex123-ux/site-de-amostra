/** Ícones em SVG (traço), sem biblioteca externa */
type P = { className?: string }

export const IcoWhats = ({ className }: P) => (
  <svg className={className} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
    <path d='M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.9.92-2.99-.2-.31a8.18 8.18 0 1 1 6.83 3.73Zm4.5-6.12c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.55.12-.17.24-.64.8-.78.96-.14.17-.29.19-.53.07a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.32.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.03c0 1.2.87 2.36 1 2.52.12.17 1.72 2.62 4.16 3.67 1.54.67 2.15.72 2.92.61.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.11-.22-.17-.47-.29Z' />
  </svg>
)
export const IcoSeta = ({ className }: P) => (
  <svg className={className} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
    <path d='M5 12h14M13 6l6 6-6 6' />
  </svg>
)
export const IcoFechar = ({ className }: P) => (
  <svg className={className} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' aria-hidden='true'>
    <path d='M6 6l12 12M18 6 6 18' />
  </svg>
)
export const IcoMapa = ({ className }: P) => (
  <svg className={className} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
    <path d='M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z' />
    <path d='M9 4v14M15 6v14' />
  </svg>
)
export const IcoAlvo = ({ className }: P) => (
  <svg className={className} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' aria-hidden='true'>
    <circle cx='12' cy='12' r='7' />
    <path d='M12 2v4M12 18v4M2 12h4M18 12h4' />
    <circle cx='12' cy='12' r='1.5' fill='currentColor' />
  </svg>
)
export const IcoCheck = ({ className }: P) => (
  <svg className={className} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.4' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
    <path d='m5 12.5 4.5 4.5L19 7.5' />
  </svg>
)
export const IcoMenu = ({ className }: P) => (
  <svg className={className} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' aria-hidden='true'>
    <path d='M4 7h16M4 12h16M4 17h10' />
  </svg>
)
export const IcoEmail = ({ className }: P) => (
  <svg className={className} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinejoin='round' aria-hidden='true'>
    <rect x='3' y='5' width='18' height='14' rx='2' />
    <path d='m4 7 8 6 8-6' />
  </svg>
)
export const IcoPino = ({ className }: P) => (
  <svg className={className} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinejoin='round' aria-hidden='true'>
    <path d='M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z' />
    <circle cx='12' cy='9.5' r='2.5' />
  </svg>
)
