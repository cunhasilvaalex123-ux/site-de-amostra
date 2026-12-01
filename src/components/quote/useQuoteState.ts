import { useCallback, useEffect, useState } from 'react'
import type { Answers, Field, Value } from '../../content/services/types'

const KEY = (id: string) => `quote:v1:${id}`
const read = (id: string): { answers: Answers; step: number; reached: number } => {
  try {
    const raw = sessionStorage.getItem(KEY(id))
    if (raw) return JSON.parse(raw)
  } catch {
    /* storage unavailable — start fresh */
  }
  return { answers: {}, step: 0, reached: 0 }
}

/**
 * Answers are scoped to ONE service id, persisted per tab (sessionStorage),
 * so switching services never leaks answers between questionnaires.
 */
export function useQuoteState(serviceId: string) {
  const [state, setState] = useState(() => read(serviceId))

  useEffect(() => setState(read(serviceId)), [serviceId])
  useEffect(() => {
    try {
      sessionStorage.setItem(KEY(serviceId), JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }, [serviceId, state])

  const set = useCallback((id: string, v: Value) => setState((s) => ({ ...s, answers: { ...s.answers, [id]: v } })), [])

  const toggle = useCallback((f: Extract<Field, { kind: 'multi' }>, value: string) => {
    setState((s) => {
      const cur = (Array.isArray(s.answers[f.id]) ? (s.answers[f.id] as string[]) : []).slice()
      const ex = f.exclusive ?? []
      let next: string[]
      if (cur.includes(value)) next = cur.filter((x) => x !== value)
      else if (ex.includes(value)) next = [value]
      else next = [...cur.filter((x) => !ex.includes(x)), value]
      return { ...s, answers: { ...s.answers, [f.id]: next } }
    })
  }, [])

  const goto = useCallback((step: number) => setState((s) => ({ ...s, step, reached: Math.max(s.reached, step) })), [])
  const reset = useCallback(() => setState({ answers: {}, step: 0, reached: 0 }), [])

  return { ...state, set, toggle, goto, reset }
}
