import { useEffect, useState } from 'react'
import { figletLines, DEFAULT_FONT } from './figlet.js'
import { SHAPE, bannerRuns, shadowCells, composeUnder } from './cells.js'

export { bannerRuns, shadowCells, composeUnder }

/** A panel: a box with its title cut into the top border. */
export function Box({ title, children, className = '', accent = false, ...rest }) {
  return (
    <fieldset className={`kol-tui-box ${accent ? 'kol-tui-box-accent' : ''} ${className}`.trim()} {...rest}>
      {title != null && <legend>{title}</legend>}
      {children}
    </fieldset>
  )
}

/** A tab row: `● Home │ ○ Programs`. `onPick(id)` makes them buttons. */
export function Tabs({ items, active, onPick }) {
  return (
    <nav className="kol-tui-tabs" aria-label="Views">
      {items.map(({ id, label }, i) => (
        <span key={id} className="kol-tui-tab">
          {i > 0 && <span className="kol-tui-sep" aria-hidden>│</span>}
          <button type="button" data-on={id === active} onClick={() => onPick?.(id)} aria-current={id === active}>
            <span aria-hidden>{id === active ? '●' : '○'}</span> {label}
          </button>
        </span>
      ))}
    </nav>
  )
}

/** The key-hint bar: `Tab: views  ?: help  q: quit`. */
export function KeyBar({ keys }) {
  return (
    <p className="kol-tui-keybar">
      {keys.map(([k, about]) => <span key={k}><b>{k}</b>: {about}</span>)}
    </p>
  )
}

/** Label and value rows, aligned. */
export function Facts({ rows }) {
  return (
    <dl className="kol-tui-facts">
      {rows.map(([k, v, tone]) => (
        <div key={k}><dt>{k}</dt><dd data-tone={tone}>{v}</dd></div>
      ))}
    </dl>
  )
}

/** `[k] action` rows; each runs `onRun(command)`. */
export function Actions({ items, onRun }) {
  return (
    <ul className="kol-tui-actions">
      {items.map(({ key, label, run }) => (
        <li key={key}><button type="button" onClick={() => onRun?.(run)}><b>[{key}]</b> {label}</button></li>
      ))}
    </ul>
  )
}

/** A table with one lit row. */
export function TuiTable({ columns, rows, lit = -1 }) {
  return (
    <table className="kol-tui-table">
      <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i} data-lit={i === lit}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
    </table>
  )
}

/** A bar meter in block characters, `width` cells wide. */
export function Meter({ value, max = 1, width = 24, label }) {
  const n = Math.max(0, Math.min(width, Math.round((value / max) * width)))
  return (
    <p className="kol-tui-meter">
      {label && <span className="kol-terminal-dim">{label} </span>}
      <span className="kol-terminal-on">{'█'.repeat(n)}</span><span className="kol-terminal-dim">{'░'.repeat(width - n)}</span>
    </p>
  )
}

const DOT = [[0x01, 0x08], [0x02, 0x10], [0x04, 0x20], [0x40, 0x80]]
/** Values as a braille dot line, `width` characters wide and `height` rows high. */
export function brailleLines(values, width = 40, height = 4) {
  const W = width * 2, H = height * 4
  const lo = Math.min(...values), hi = Math.max(...values)
  const grid = Array.from({ length: height }, () => Array(width).fill(0))
  for (let x = 0; x < W; x++) {
    const v = values[Math.floor((x / W) * values.length)] ?? 0
    const y = H - 1 - Math.round(((v - lo) / (hi - lo || 1)) * (H - 1))
    grid[Math.floor(y / 4)][Math.floor(x / 2)] |= DOT[y % 4][x % 2]
  }
  return grid.map((row) => row.map((b) => String.fromCharCode(0x2800 + b)).join(''))
}
export function Spark({ values, width = 40, height = 4, label }) {
  return (
    <div className="kol-tui-spark">
      <pre className="kol-terminal-on">{brailleLines(values, width, height).join('\n')}</pre>
      {label && <p className="kol-terminal-dim">{label}</p>}
    </div>
  )
}

/**
 * A block-letter banner (his Hazelnut reference): figlet letters, the fill in stripes of the theme's two accents and
 * figlet's own outline in the dim ink. `stripes`: 'rows' (alternate rows), 'halves' (top and bottom), 'solid'.
 * `under`: text art the letters cut their shape out of (`composeUnder`), one grid as a terminal draws it.
 */
export function Banner({ text = 'KOLKRABBI', font = DEFAULT_FONT, stripes = 'rows', shadow, under, className = '' }) {
  const [lines, setLines] = useState(null)
  useEffect(() => {
    let live = true
    figletLines(text, font).then((l) => { if (live) setLines(l) }, () => { if (live) setLines([text]) })
    return () => { live = false }
  }, [text, font])
  if (!lines) return <pre className={`kol-tui-banner ${className}`.trim()} aria-label={text}>{'\n'.repeat(5)}</pre>
  const cols = Math.max(...lines.map((l) => [...l].length))
  const tone = (i) => (stripes === 'solid' ? 'a' : stripes === 'halves' ? (i < lines.length / 2 ? 'a' : 'b') : i % 2 ? 'b' : 'a')
  if (shadow || under) {
    const cells = shadowCells(lines, shadow || 'none')
    const rows = under ? composeUnder(cells, under) : cells
    const runs = (row, i) => row.reduce((acc, cell) => {
      const k = cell.k === 'fill' ? tone(cell.row ?? i) : cell.k
      const shape = SHAPE[cell.ch]
      const last = acc[acc.length - 1]
      if (last && last.k === k && last.bg === cell.bg && last.shape === shape) last.text += cell.ch; else acc.push({ k, bg: cell.bg, shape, text: cell.ch })
      return acc
    }, [])
    return (
      <div className="kol-tui-banner-fit"><pre className={`kol-tui-banner ${className}`.trim()} role="img" aria-label={text} data-shadow={shadow} style={{ '--kol-tui-cols': Math.max(...rows.map((r) => r.length)) }}>
        {rows.map((row, i) => (
          <span key={i} className="kol-tui-banner-row">
            {runs(row, i).map((r, j) => <span key={j} data-k={r.k} data-bg={r.bg} data-block={r.shape}>{r.k === 'art' ? [...r.text].map((ch, n) => <i key={n}>{ch}</i>) : r.text}</span>)}
            {'\n'}
          </span>
        ))}
      </pre></div>
    )
  }
  return (
    <div className="kol-tui-banner-fit"><pre className={`kol-tui-banner ${className}`.trim()} role="img" aria-label={text} style={{ '--kol-tui-cols': cols }}>
      {lines.map((l, i) => (
        <span key={i} className="kol-tui-banner-row">
          {bannerRuns(l).map((r, j) => <span key={j} data-k={r.kind === 'solid' || r.kind === 'fill' || r.kind === 'top' || r.kind === 'bottom' ? tone(i) : r.kind} data-block={SHAPE[r.text[0]]}>{r.text}</span>)}
          {'\n'}
        </span>
      ))}
    </pre></div>
  )
}

/** Text art (braille, blocks or ASCII) in the accent, its size fitted to its box. */
export function Art({ text, label, className = '' }) {
  const lines = String(text).replace(/\s+$/, '').split('\n')
  const cols = Math.max(...lines.map((l) => [...l].length))
  return (
    <div className="kol-tui-banner-fit"><pre className={`kol-tui-art ${className}`.trim()} role="img" aria-label={label} style={{ '--kol-tui-cols': cols }}>{lines.map((l, i) => <span key={i}>{[...l].map((ch, n) => <i key={n}>{ch}</i>)}{'\n'}</span>)}</pre></div>
  )
}
