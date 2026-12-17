import { useRef, useState, useEffect } from 'react'
import Button from '../atoms/Button.jsx'

/**
 * ActionButton — An icon button that shows it worked. It is a Button with `confirmIcon`, and keeps its props for its callers.
 *
 * @param {string}                 icon                  the icon at rest
 * @param {string}                 [confirmIcon]         the icon once it has worked, or the on icon with `toggle`
 * @param {string}                 [label]               its name and tooltip at rest
 * @param {string}                 [confirmLabel]        its name once it has worked
 * @param {Function}               [onAction]            called on a press; the tick waits for it to finish
 * @param {string}                 [href]                an address; it becomes a link
 * @param {number}                 [hold=2000]           how long the tick stays, in ms
 * @param {'xs'|'sm'|'md'|'lg'}    [size='xs']           24, 28, 32 or 40 across
 * @param {number}                 [iconSize]            the size of the icon alone
 * @param {boolean}                [toggle=false]        stays on until it is pressed again
 * @param {'copy'|'media'|'inline'} [chrome='copy']      the look: CodeBlock's, boxed over a photo, or bare in text
 * @param {string}                 [className]           extra classes
 */
const PRESS_HOLD = 1600

const CHROME = {
  media: 'kol-media-control',
  inline: 'kol-inline-control',
}

export default function ActionButton({
  icon,
  confirmIcon,
  label,
  confirmLabel,
  onAction,
  href,
  hold = 2000,
  size = 'xs',
  iconSize,
  chrome = 'copy',
  toggle = false,
  className = '',
  ...rest
}) {
  const [done, setDone] = useState(false)
  const [pressed, setPressed] = useState(false)
  const timer = useRef(null)
  const pressTimer = useRef(null)

  useEffect(() => () => { clearTimeout(timer.current); clearTimeout(pressTimer.current) }, [])

  const handle = async (event) => {
    clearTimeout(pressTimer.current)
    setPressed(true)
    pressTimer.current = setTimeout(() => setPressed(false), PRESS_HOLD)
    if (onAction) await onAction(event)
    clearTimeout(timer.current)
    if (toggle) {
      setDone((on) => !on)
      return
    }
    setDone(true)
    timer.current = setTimeout(() => setDone(false), hold)
  }

  const aria = (done && confirmLabel) || label
  const own = CHROME[chrome]
  const look = own
    ? { kind: 'plain', className: `${own}${toggle && done ? ` ${own}--on` : ''}${pressed ? ` ${own}--pressed` : ''} ${className}`.trim() }
    : { variant: 'ghost', className: `kol-copy-btn ${className}`.trim() }
  return (
    <Button
      {...look}
      size={size}
      iconOnly={icon}
      iconSize={iconSize}
      confirmIcon={confirmIcon}
      confirmed={done}
      href={href}
      {...(href ? { onClickCapture: handle } : { onClick: handle })}
      aria-label={aria || undefined}
      {...rest}
    />
  )
}
