import { useEffect } from 'react'
import { company } from '../config/company'

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} — ${company.name}`
    const m = document.querySelector('meta[name="description"]')
    if (m && description) m.setAttribute('content', description)
  }, [title, description])
}
