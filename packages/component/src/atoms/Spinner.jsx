/**
 * Spinner — A ring that turns while something loads.
 *
 * @param {number}    [size=16]          its size
 * @param {ReactNode} [children]         your own mark in place of the ring, such as the app's logo; it pulses instead of turning
 * @param {string}    [label='Loading']  what a screen reader says
 * @param {string}    [className]        extra classes
 */
export default function Spinner({ size = 16, label = 'Loading', className = '', children, ...rest }) {
  const motion = children ? 'motion-safe:animate-[kol-pulse_1.6s_ease-in-out_infinite]' : 'motion-safe:animate-spin'
  return (
    <span role="status" aria-label={label} className={`kol-spinner inline-flex shrink-0 items-center justify-center ${motion} ${className}`.trim()} {...rest}>
      {children ?? (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M14 8a6 6 0 1 1-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}
    </span>
  )
}
