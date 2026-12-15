/* taxonomy-ok: canvas chrome beside PathNodeOverlay — svg marks inside the host's own svg, no KOL part nested */
/**
 * OverlayLetterTool — The letter editor's tools on its canvas. what the letter editor's dock tools draw on the letter's canvas, from kol-fxr's
 * `typelab/letterTool.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.14): Lasso's loop (dashed, on the accent at 8),
 * Pencil's trail, Knife's cut, Measurement's line with a dot at each ink crossing and each gap's width above it, and
 * the origin placed by hand (a cross and a ring). Svg marks for the host's own `<svg>`, in its pixels, every one deaf to
 * the pointer. Draws only: the host owns the tools and works out every point.
 *
 * @param {Object} [mark]  the tool's drawing, one of: { kind: 'lasso', points }, { kind: 'pencil', points },
 *                         { kind: 'knife', a, b }, { kind: 'measure', a, b, hits: [{x,y}], gaps: [{x,y,label}],
 *                         data: { width, gaps, u } (the readings, set as `data-measure*`) }; points are { x, y }
 * @param {Object} [origin]  { x, y } the origin placed by hand
 */
const accent = 'var(--kol-accent-primary)'
const tint = 'color-mix(in srgb, var(--kol-accent-primary) 8%, transparent)'
const LABEL = { fontSize: 11, fontFamily: 'var(--kol-font-family-ui, Inter, system-ui, sans-serif)' }
const list = (pts) => pts.map((q) => `${q.x},${q.y}`).join(' ')

export default function OverlayLetterTool({ mark, origin }) {
  let drawn = null
  if (mark?.kind === 'lasso') drawn = <polygon data-lasso points={list(mark.points)} fill={tint} stroke={accent} strokeWidth={1} strokeDasharray="3 3" pointerEvents="none" />
  else if (mark?.kind === 'pencil') drawn = <polyline data-pencil points={list(mark.points)} fill="none" stroke={accent} strokeWidth={1.5} pointerEvents="none" />
  else if (mark?.kind === 'knife') drawn = <line data-knife x1={mark.a.x} y1={mark.a.y} x2={mark.b.x} y2={mark.b.y} stroke={accent} strokeWidth={1} pointerEvents="none" />
  else if (mark?.kind === 'measure') {
    drawn = (
      <g data-measure={mark.data.width} data-measure-gaps={mark.data.gaps} data-measure-u={mark.data.u} pointerEvents="none">
        <line x1={mark.a.x} y1={mark.a.y} x2={mark.b.x} y2={mark.b.y} stroke={accent} strokeWidth={1} />
        {mark.hits.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={3} fill={accent} />)}
        {mark.gaps.map((s, i) => <text key={i} x={s.x} y={s.y - 6} textAnchor="middle" fill={accent} style={LABEL}>{s.label}</text>)}
      </g>
    )
  }
  return (
    <>
      {drawn}
      {origin && <g data-origin-at pointerEvents="none" stroke={accent} strokeWidth={1}><line x1={origin.x - 6} y1={origin.y} x2={origin.x + 6} y2={origin.y} /><line x1={origin.x} y1={origin.y - 6} x2={origin.x} y2={origin.y + 6} /><circle cx={origin.x} cy={origin.y} r={3} fill="none" /></g>}
    </>
  )
}
