/**
 * IconPlate — An icon on a plain square. An icon on a plain light or dark square, for judging how it is drawn.
 *
 * @param {number|'fill'}   [size=24]         the width of the square, or `fill` for the width of its parent
 * @param {'light'|'dark'}  [ground='light']  a white or a black square, the same in both themes
 * @param {boolean}         [guide=false]     the 24 grid of keylines behind the icon
 * @param {ReactNode}       [children]        the icon, at the size of the square
 * @param {string}          [className]       extra classes
 */
export default function IconPlate({ size = 24, ground = 'light', guide = false, className = '', style, children, ...rest }) {
  const light = ground !== 'dark'
  const box = size === 'fill' ? { width: '100%', aspectRatio: '1 / 1' } : { width: size, height: size }
  return (
    <span
      {...rest}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${className}`.trim()}
      style={{ ...box, background: light ? '#FFFFFF' : '#0E0E11', color: light ? '#0E0E11' : '#FFFFFF', ...style }}
    >
      {guide && <KeylineGuide light={light} />}
      {children}
    </span>
  )
}

/**
 * KeylineGuide — The 24 grid of keylines, filling its parent.
 *
 * @param {boolean} [light=true]  drawn on a light square
 */
export function KeylineGuide({ light = true }) {
  const key = light ? '#CA3ABC' : '#F2D24B'
  return (
    <svg aria-hidden="true" width="100%" height="100%" viewBox="0 0 24 24" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <g stroke="#0A8DA4" strokeWidth="0.1" strokeDasharray="0.4 0.6" fill="none">
        <path d="M0 0 L24 24" />
        <path d="M24 0 L0 24" />
      </g>
      <g stroke={key} strokeWidth="0.1" strokeDasharray="0.4 0.6" fill="none">
        <rect x="4" y="2" width="16" height="20" rx="1" />
        <rect x="3" y="3" width="18" height="18" rx="1" />
        <rect x="2" y="4" width="20" height="16" rx="1" />
        <circle cx="12" cy="12" r="4" />
      </g>
    </svg>
  )
}
