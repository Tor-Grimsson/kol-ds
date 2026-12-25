import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ControlsCard from '../molecules/ControlsCard.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'

export const CURVE_KINDS = [
  { value: 'epicycle', label: 'Epicycle' },
  { value: 'polar',    label: 'Polar' },
  { value: 'param2d',  label: 'Parametric 2D' },
  { value: 'param3d',  label: 'Parametric 3D' },
  { value: 'points',   label: 'Points' },
  { value: 'maurer',   label: 'Maurer rose' },
]

const TAU = Math.PI * 2

export function defaultCurveFor(kind) {
  switch (kind) {
    case 'epicycle': return { kind, turns: 2, terms: [{ amp: 1, freq: 1, phase: 0 }] }
    case 'param2d':  return { kind, range: [0, TAU], x: 'sin(3*t)', y: 'sin(2*t + 0.6)' }
    case 'param3d':  return { kind, range: [0, 6 * TAU], x: 'cos(t)', y: 'sin(t)', z: '0.3*t' }
    case 'points':   return { kind, count: 1400, a: 'k*TAU/(PHI*PHI)', r: 'sqrt(k)' }
    case 'maurer':   return { kind, n: 6, d: 71 }
    default:         return { kind: 'polar', range: [0, 6 * TAU], r: '3*sin(6*th)' }
  }
}

const num = (v, fb) => { const n = Number(v); return Number.isFinite(n) ? n : fb }

function NumberField({ value, onCommit, ...rest }) {
  return <Input type="number" variant="primary" size="xs" {...rest} value={String(value)} onCommit={onCommit} />
}

function ExprField({ label, value, args, validate, onCommit }) {
  const bad = validate && String(value ?? '').trim() !== '' && !validate(value, args)
  return (
    <LabeledControl label={label} hint={bad ? 'doesn’t compile — last good kept' : undefined}>
      <Input
        variant="primary" size="xs" className="w-full"
        style={{ fontFamily: 'var(--kol-type-text-font, var(--kol-font-family-mono))', fontVariantLigatures: 'none' }}
        value={value ?? ''}
        onCommit={(v) => { if (v !== value) onCommit(v) }}
      />
    </LabeledControl>
  )
}

function RangeFields({ def, commit }) {
  const [a, b] = def.range || [0, 1]
  return (
    <div className="grid grid-cols-2 gap-2">
      <LabeledControl label="Start">
        <NumberField value={a} onCommit={(v) => commit({ range: [num(v, a), b] })} />
      </LabeledControl>
      <LabeledControl label="End">
        <NumberField value={b} onCommit={(v) => commit({ range: [a, num(v, b)] })} />
      </LabeledControl>
    </div>
  )
}

function TermsEditor({ def, commit }) {
  const terms = def.terms || []
  const setTerm = (i, key, v) => commit({ terms: terms.map((tm, j) => (j === i ? { ...tm, [key]: v } : tm)) })
  const addTerm = () => commit({ terms: [...terms, { amp: 0.5, freq: 2, phase: 0 }] })
  const removeTerm = (i) => commit({ terms: terms.filter((_, j) => j !== i) })
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="kol-helper-10 text-meta">Vectors</span>
        <Button variant="accent" size="xs" onClick={addTerm}>Add</Button>
      </div>
      <div className="grid grid-cols-[1fr_1fr_1fr_auto] gap-1.5 items-center min-w-0 [&>*]:min-w-0">
        <span className="kol-helper-10 text-meta text-center">amp</span>
        <span className="kol-helper-10 text-meta text-center">freq</span>
        <span className="kol-helper-10 text-meta text-center">phase</span>
        <span />
        {terms.map((tm, i) => (
          <TermRow key={i} term={tm} onSet={(k, v) => setTerm(i, k, v)} onRemove={() => removeTerm(i)} canRemove={terms.length > 1} />
        ))}
      </div>
    </div>
  )
}

function TermRow({ term, onSet, onRemove, canRemove }) {
  const cell = (key, fallback) => (
    <NumberField value={term[key] ?? fallback} onCommit={(v) => onSet(key, num(v, term[key] ?? fallback))} />
  )
  return (
    <>
      {cell('amp', 1)}
      {cell('freq', 1)}
      {cell('phase', 0)}
      <Button variant="ghost" size="xs" onClick={onRemove} disabled={!canRemove} aria-label="Remove vector">×</Button>
    </>
  )
}

/**
 * CurveEditor — Write a curve by its formulas. Write a curve as a kind and its formulas: polar, parametric, a sum of circles, points or a Maurer rose.
 *
 * It is a ControlsCard: the kind is its menu, the formulas its fields, and `preview` the drawing beside them.
 *
 * Changing the kind starts from that kind's defaults. While `stock` is set, the first change copies the stock curve
 * into your own, and `onChange` says so.
 *
 * @param {Object} value  the curve, `{ kind, range, r, x, y, z, turns, terms, count, a, n, d }` as its kind needs
 * @param {Function} onChange  `(curve, { fork, extras }) => void`; `fork` is true when this change leaves a stock curve
 * @param {Object} [stock]  a stock curve being shown, `{ label, copies, spiral, layerCopies, layerSpiral }`; unset once it is your own
 * @param {Function} [validate]  `(formula, args) => boolean`; a formula that fails shows a note under its field
 * @param {Array} [kinds]  the kinds in the menu, `[{ value, label }]`
 * @param {Function} [defaultFor]  `(kind) => curve`, the curve a new kind starts from
 * @param {ReactNode} [preview]  the curve drawn, beside the fields
 * @param {'sm'|'md'} [size='sm']  the card's text, as ControlsCard's
 * @param {string} [className]  on the card
 */
export default function CurveEditor({ value, onChange, stock = null, validate, kinds = CURVE_KINDS, defaultFor = defaultCurveFor, preview, size = 'sm', className = '' }) {
  const def = value ?? defaultFor('polar')
  const kind = def.kind || 'polar'
  const isCustom = stock == null

  const commit = (defPatch) => {
    const extras = {}
    if (!isCustom) {
      if ((stock.layerCopies ?? 1) <= 1 && (stock.copies ?? 0) > 1) extras.copies = stock.copies
      if (!((stock.layerSpiral ?? 0) > 0) && (stock.spiral ?? 0) > 0) extras.spiral = stock.spiral
    }
    onChange?.({ ...def, ...defPatch }, { fork: !isCustom, extras })
  }
  const setKind = (k) => {
    if (k === kind) return
    onChange?.(defaultFor(k), { fork: !isCustom, extras: {} })
  }

  return (
    <ControlsCard label="Curve" options={kinds} value={kind} onChange={setKind} preview={preview} size={size} className={`kol-curve-editor ${className}`.trim()}>
      {!isCustom && (
        <p className="kol-mono-10 text-meta">Editing “{stock.label}” forks it to a custom curve.</p>
      )}

      {kind === 'epicycle' && (
        <>
          <LabeledControl label="Turns">
            <NumberField value={def.turns ?? 1} onCommit={(v) => commit({ turns: num(v, def.turns ?? 1) })} />
          </LabeledControl>
          <TermsEditor def={def} commit={commit} />
        </>
      )}

      {kind === 'polar' && (
        <>
          <RangeFields def={def} commit={commit} />
          <ExprField label="r(th)" value={def.r} args={['th']} validate={validate} onCommit={(v) => commit({ r: v })} />
        </>
      )}

      {(kind === 'param2d' || kind === 'param3d') && (
        <>
          <RangeFields def={def} commit={commit} />
          <ExprField label="x(t)" value={def.x} args={['t']} validate={validate} onCommit={(v) => commit({ x: v })} />
          <ExprField label="y(t)" value={def.y} args={['t']} validate={validate} onCommit={(v) => commit({ y: v })} />
          {kind === 'param3d' && <ExprField label="z(t)" value={def.z} args={['t']} validate={validate} onCommit={(v) => commit({ z: v })} />}
        </>
      )}

      {kind === 'points' && (
        <>
          <LabeledControl label="Count">
            <NumberField value={def.count ?? 1400} onCommit={(v) => commit({ count: Math.max(1, Math.round(num(v, def.count ?? 1400))) })} />
          </LabeledControl>
          <ExprField label="a(k)" value={def.a} args={['k']} validate={validate} onCommit={(v) => commit({ a: v })} />
          <ExprField label="r(k)" value={def.r} args={['k']} validate={validate} onCommit={(v) => commit({ r: v })} />
        </>
      )}

      {kind === 'maurer' && (
        <div className="grid grid-cols-2 gap-2">
          <LabeledControl label="n"><NumberField value={def.n ?? 6} onCommit={(v) => commit({ n: num(v, def.n ?? 6) })} /></LabeledControl>
          <LabeledControl label="d°"><NumberField value={def.d ?? 71} onCommit={(v) => commit({ d: num(v, def.d ?? 71) })} /></LabeledControl>
        </div>
      )}
    </ControlsCard>
  )
}
