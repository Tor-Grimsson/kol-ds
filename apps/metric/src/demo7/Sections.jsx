import { createContext, useContext, useRef, useState } from 'react'
import { ResizableHandle } from '@kolkrabbi/kol-component'
import useMetricsData from '../useMetricsData.js'

export function useLive() {
  return useMetricsData({ mainHost: 'kolkrabbi.io' })
}

export const Editing = createContext(false)
const read = (k) => { try { return Number(localStorage.getItem(k)) || null } catch { return null } }
export function Sized({ id, className = '', children }) {
  const editing = useContext(Editing)
  const ref = useRef(null)
  const base = useRef(null)
  const key = `demo9-card-${id}`
  const [h, setH] = useState(() => read(key))
  return (
    <div ref={ref} data-card={id}
      className={`relative min-w-0 [&>section]:h-full ${className} ${editing ? 'rounded outline outline-1 outline-dashed outline-[var(--kol-fg-24)]' : ''}`}
      style={{ height: h || undefined, overflow: h ? 'hidden' : undefined }}>
      {children}
      {editing && (
        <ResizableHandle axis="y"
          onDrag={(d) => { if (base.current == null) base.current = ref.current.offsetHeight; setH(Math.max(120, Math.round(base.current + d))) }}
          onEnd={() => { base.current = null; try { localStorage.setItem(key, String(ref.current.offsetHeight)) } catch {} }} />
      )}
    </div>
  )
}
