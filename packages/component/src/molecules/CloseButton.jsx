import Button from '../atoms/Button.jsx'
import { glyphSize } from '../hooks/glyphLadders.js'

/**
 * CloseButton — The x that closes a thing. It is a Button, and keeps its props for its callers.
 *
 * @param {Function}            onClick                closes it
 * @param {'xs'|'sm'|'md'|'lg'} [size='xs']            the size of the row it sits in
 * @param {boolean}             [hover=true]           the fill on hover; off keeps the box
 * @param {boolean}             [frame=true]           the box around the x; off draws the x alone
 * @param {boolean}             [states=true]          the same as `hover`
 * @param {'media'}             [variant]              the round 44 close over full screen media
 * @param {string}              [label='Close']        its name for screen readers
 * @param {string}              [className]            extra classes
 */
export default function CloseButton({ onClick, size = 'xs', label = 'Close', hover, frame = true, states = true, variant, className = '', ...rest }) {
  const washes = hover ?? states
  if (variant === 'media') {
    return (
      <Button kind="plain" iconOnly="x" iconSize={20} onClick={onClick} aria-label={label}
        className={`kol-overlay-scrim inline-flex size-[var(--kol-ctl-44)] shrink-0 cursor-pointer items-center justify-center rounded-full border-0 p-0 text-white outline-none hover:bg-[color-mix(in_srgb,var(--kol-color-ab-black)_64%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kol-color-ab-white)] ${className}`.trim()} {...rest} />
    )
  }
  if (!frame) {
    return (
      <Button kind="plain" iconOnly="x" iconSize={glyphSize(size, true)} onClick={onClick} aria-label={label} className={`inline-flex shrink-0 items-center justify-center bg-transparent border-none p-0 cursor-pointer text-oq-96 ${className}`.trim()} {...rest} />
    )
  }
  if (!washes) {
    return (
      <Button
        kind="nav"
        size={size}
        iconOnly="x"
        onClick={onClick}
        aria-label={label}
        className={`kol-ink-step [--kol-btn-layer-hover-bg:transparent] [--kol-btn-layer-pressed-bg:transparent] ${className}`.trim()}
        {...rest}
      />
    )
  }
  return (
    <Button
      kind="nav"
      size={size}
      iconOnly="x"
      onClick={onClick}
      aria-label={label}
      className={className}
      {...rest}
    />
  )
}
