import { Children } from 'react'

const CORNER = { xs: 4, sm: 4, md: 8, lg: 8 }

/** The bridge between two linked fields, 8 wide. */
export const InputBridge = ({ className = '' }) => (
  <svg data-bridge aria-hidden="true" width="8" height="16" viewBox="0 0 8 16" className={`kol-input-bridge shrink-0 ${className}`.trim()}>
    <path d="M0 0C0 3 1.5 4.5 4 4.5S8 3 8 0V16C8 13 6.5 11.5 4 11.5S0 13 0 16Z" fill="currentColor" />
  </svg>
)

/**
 * InputGroup — Inputs and Buttons that belong together.
 *
 * Joined, they share one line, grey on hover and blue while typing in any of them. Linked, each field keeps its own.
 *
 * @param {'joined'|'linked'}   [variant='joined']  side by side as one field, or two fields 8 apart
 * @param {boolean}             [link=true]         with `linked`: a bridge between the two, as while one follows the other
 * @param {'xs'|'sm'|'md'|'lg'} [size='md']         the size of its parts, for the corners
 * @param {number}              [corner]            the corner in pixels; unset, 4 at xs and sm and 8 at md and lg
 * @param {ReactNode}           children            Inputs and Buttons of one size
 * @param {string}              [className]         extra classes
 */
export default function InputGroup({ variant = 'joined', link = true, size = 'md', corner, children, className = '', style, ...props }) {
  const parts = Children.toArray(children)
  const linked = variant === 'linked'
  if (parts.length < 2) return <>{children}</>
  return (
    <div role="group" {...props} style={{ '--kol-input-group-r': `${corner ?? CORNER[size] ?? 8}px`, ...style }}
      className={`kol-input-group kol-input-group--${linked ? 'linked' : 'joined'} ${className}`.trim()}>
      {linked && link ? <>{parts[0]}<InputBridge />{parts.slice(1)}</> : linked ? <>{parts[0]}<span className="w-2 shrink-0" />{parts.slice(1)}</> : children}
    </div>
  )
}
