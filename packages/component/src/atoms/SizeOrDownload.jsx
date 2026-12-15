import { useEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'

export default function SizeOrDownload({
  children,
  href,
  icon = 'download',
  confirmIcon = 'check',
  label = 'Download',
  confirmLabel = 'Downloaded',
}) {
  const [done, setDone] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const click = (event) => {
    if (!href) event.preventDefault()
    clearTimeout(timer.current)
    setDone(true)
    timer.current = setTimeout(() => setDone(false), 2000)
  }

  return (
    <a
      href={href ?? '#'}
      onClick={click}
      aria-label={done ? confirmLabel : label}
      className="group/size -mx-1 inline-grid items-end justify-items-start rounded-[var(--kol-radius-4)] px-1 transition-colors duration-500 ease-[var(--kol-ease-house)] hover:bg-ui-field active:bg-ui-field-hover"
    >
      <span
        className="kol-mono-12 text-oq-80 group-hover/size:opacity-0"
        style={{ gridArea: '1 / 1', transition: 'opacity 500ms var(--kol-ease-house)' }}
      >
        {children}
      </span>

      <span
        className="inline-flex items-center opacity-0 group-hover/size:opacity-100"
        style={{ gridArea: '1 / 1', transition: 'opacity 500ms var(--kol-ease-house)' }}
      >
        <span className="inline-flex w-0 overflow-hidden transition-[width] duration-500 ease-[var(--kol-ease-house)] group-hover/size:w-[20px] group-hover/size:delay-200">
          <span className="inline-flex h-4 w-4 -translate-x-2 items-center justify-center text-oq-80 transition-transform duration-500 ease-[var(--kol-ease-house)] group-hover/size:translate-x-0 group-hover/size:delay-200">
            <IconLoader name={done ? confirmIcon : icon} size={16} />
          </span>
        </span>
        <span className="kol-mono-12 text-oq-80">{label}</span>
      </span>
    </a>
  )
}
