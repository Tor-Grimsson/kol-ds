import { useCallback, useEffect, useState } from 'react'
import { Menu } from './Menu.jsx'
import { pushLayer, popLayer } from '../utilities/layerStack.js'

/** useContextMenu — Where the menu opens and for what: `openAt(event, payload)` from a right-click, and `close()`. */
export function useContextMenu() {
  const [state, setState] = useState(null)

  const openAt = useCallback((event, payload = null) => {
    event.preventDefault()
    event.stopPropagation()
    setState({ x: event.clientX, y: event.clientY, payload })
  }, [])

  const close = useCallback(() => setState(null), [])

  return { open: !!state, x: state?.x, y: state?.y, payload: state?.payload ?? null, openAt, close }
}

/**
 * ContextMenu — A menu that opens where you right-click.
 *
 * @param {Object} menu what `useContextMenu()` returns
 * @param {ReactNode|Function} children the rows; a function gets the payload handed to `openAt`, so one menu serves a whole list
 * @param {'xs'|'sm'|'md'|'lg'} [size=xs] the rows' height and text
 * @param {string} [className] on the list
 */
export default function ContextMenu({ menu, children, variant, size, className = '' }) {
  useEffect(() => {
    if (!menu.open) return undefined
    const layer = pushLayer()
    return () => popLayer(layer)
  }, [menu.open])
  if (!menu.open) return null
  return (
    <Menu anchor={{ x: menu.x, y: menu.y }} placement="right-start" offset={2} size={size} open onOpenChange={(v) => { if (!v) menu.close() }} variant={variant} panelClassName={`min-w-44 ${className}`.trim()}>
      <div onClick={menu.close} role="none" className="flex flex-col gap-[var(--kol-spacing-0-5)]">
        {typeof children === 'function' ? children(menu.payload) : children}
      </div>
    </Menu>
  )
}
