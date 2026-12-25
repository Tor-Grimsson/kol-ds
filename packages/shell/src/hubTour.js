import { useState } from 'react'

export function useHubTour({ walkthrough, action, touring: held, onTouringChange }) {
  const [own, setOwn] = useState(false)
  const touring = held ?? own
  const setTouring = (v) => { const next = typeof v === 'function' ? v(touring) : v; setOwn(next); onTouringChange?.(next) }
  const close = () => setTouring(false)
  const steps = (walkthrough ?? []).map((s) => (
    Array.isArray(s.actions) ? { ...s, actions: s.actions.map((a) => ({ ...a, onClick: () => { close(); a.onClick?.() } })) }
      : typeof s.actions === 'function' ? { ...s, actions: s.actions(close) } : s))
  const actions = [
    ...(action ? [{ label: action.label, icon: 'plus', onPress: action.onClick }] : []),
    ...(steps.length ? [{ label: touring ? 'Close walkthrough' : 'Walkthrough', icon: 'book-open', onPress: () => setTouring((t) => !t) }] : []),
  ]
  return { touring, steps, close, actions }
}
