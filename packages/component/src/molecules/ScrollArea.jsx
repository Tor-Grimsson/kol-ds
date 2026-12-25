import { forwardRef, useImperativeHandle, useRef } from 'react'
import useScrollFade from '../hooks/useScrollFade.js'

const THIN = '[&::-webkit-scrollbar]:size-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-(--kol-ui-line) [&::-webkit-scrollbar-corner]:bg-transparent'

/**
 * ScrollArea — A box that scrolls with a thin scrollbar. A box that scrolls with a thin scrollbar and fades what it clips.
 *
 * @param {boolean}   [horizontal=false]  scrolls sideways instead of down
 * @param {boolean}   [fade=true]         fades the edges where more lies beyond
 * @param {ReactNode} children            what scrolls
 * @param {string}    [className]         its size, such as `h-72 w-48`
 */
const ScrollArea = forwardRef(function ScrollArea({ horizontal = false, fade = true, className = '', children, ...rest }, ref) {
  const box = useRef(null)
  useImperativeHandle(ref, () => box.current)
  useScrollFade(box, fade, horizontal ? 'x' : 'y')
  const flow = horizontal ? 'overflow-x-auto overflow-y-hidden' : 'overflow-y-auto overflow-x-hidden'
  const edge = fade ? (horizontal ? 'kol-scroll-fade--x' : 'kol-scroll-fade') : ''
  return (
    <div ref={box} className={`kol-scroll-area ${flow} ${edge} ${THIN} ${className}`.replace(/\s+/g, ' ').trim()} {...rest}>
      {children}
    </div>
  )
})

export default ScrollArea
