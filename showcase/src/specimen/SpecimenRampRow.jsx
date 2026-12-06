import { useLayoutEffect, useRef, useState } from 'react'
import { fontStack, fontClass, rampType } from './specimenRamp.js'

/* the columns the ramp's heads and rows share: step 160, sample, size, line height, tracking 128 each */
export const RAMP_COLUMNS = 'grid grid-cols-[160px_minmax(0,1fr)_128px_128px_128px] items-center'

const DEFAULT_SANS_WEIGHTS = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' }
const DEFAULT_MONO_WEIGHTS = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' }
const DEFAULT_TYPEFACE_NAMES = { mono: 'JetBrains Mono' }

/**
 * Read a computed-style object into a printable metric record. Exported so
 * consumers can reuse the exact same derivation in tests or custom rows.
 * (Moved from `SpecimenLive` with the Specimen fold, 2026-12-04.)
 */
export function readMeta(cs, {
  sansWeightNames = DEFAULT_SANS_WEIGHTS,
  monoWeightNames = DEFAULT_MONO_WEIGHTS,
  typefaceNames = DEFAULT_TYPEFACE_NAMES,
} = {}) {
  const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim()
  const mono = /mono/i.test(fam)
  const typeface = mono ? typefaceNames.mono : (typefaceNames.sans ?? fam.replace(/ (Narrow|Compact|Tight)$/, ''))
  const width = /Narrow/.test(fam) ? 'Narrow' : /Compact/.test(fam) ? 'Compact' : /Tight/.test(fam) ? 'Tight' : mono ? 'Monospace' : 'Regular'
  const w = parseInt(cs.fontWeight, 10)
  const wname = (mono ? monoWeightNames : sansWeightNames)[w]
  const size = parseFloat(cs.fontSize)
  const lh = parseFloat(cs.lineHeight)
  const leading = Number.isNaN(lh) ? cs.lineHeight : `${+lh.toFixed(1)}px (${(lh / size).toFixed(2)}×)`
  const ls = parseFloat(cs.letterSpacing)
  const tracking = !ls ? '0' : `${cs.letterSpacing} (${(ls / size).toFixed(3)}em)`
  return {
    fam, typeface, width, weight: `${w}${wname ? ` ${wname}` : ''}`, size: `${+size.toFixed(1)}px`, leading, tracking,
    /* the numbers behind the strings, for the row's columns; NaN line height = `normal` */
    raw: { size, lineHeight: lh, letterSpacing: ls || 0 },
  }
}

/**
 * The measuring: reads `ref`'s computed style into a readMeta record, again once webfonts land and whenever `key`
 * changes.
 */
export function useMeasuredType(ref, key, metaConfig) {
  const [m, setM] = useState(null)

  useLayoutEffect(() => {
    const measure = () => { if (ref.current) setM(readMeta(getComputedStyle(ref.current), metaConfig)) }
    measure()
    // Re-measure once webfonts land — line-height can resolve as `normal`
    // (font-dependent) before the face loads, which would print a stale leading.
    let cancelled = false
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => { if (!cancelled) measure() })
    }
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return m
}

/**
 * SpecimenRampRow — One ramp step. The library master `SpecimenRampRow` (Styleguide page, Ramp section): the step and
 * the sample in the step's own size and line height (`--kol-ramp-size-*` / `--kol-ramp-line-height-*`), then its size,
 * line height and tracking. The numbers are MEASURED off the rendered sample (`useMeasuredType`), so they can never
 * drift from the tokens; `size` / `lineHeight` override them when given.
 *
 * The Specimen fold (2026-12-04, plan-2026-12-04-type-in-figma-one-ramp-one-specimen W3.2) made it the one row:
 * `weights` is the old `SpecimenWeightsRow` (the step in extra bold, 200 wide, then the sample once per weight the font
 * offers, 64 apart, the row as tall as its ramp row), and `typeClass` is the old `SpecimenLive` row (a type class in
 * place of a step: the sample takes the class, the label is the class name, the numbers are measured the same way).
 *
 * @param {string}  [step]        a ramp step, `d1` to `l12`
 * @param {string}  [typeClass]   a type class to show in place of a step, e.g. `kol-sans-heading-01`
 * @param {string}  [label]       the step as shown; default the step uppercased, e.g. "T4", or the type class
 * @param {string}  [sample]      default "Jump really high"; with `weights`, the master's "Semi" under 400, "Bold" from 400
 * @param {string}  [size]        overrides the measured size column
 * @param {string}  [lineHeight]  overrides the measured line height column
 * @param {boolean} [case]        the sample in capitals (Figma `case`)
 * @param {boolean} [italic]
 * @param {boolean} [underline]
 * @param {boolean} [weights]     the step in every weight of the font (Figma `weights`)
 * @param {Object}  [font]        the sheet's font; `font.weights` (`[{ name, value }]`), `font.tracking[step]` (em)
 */
export default function SpecimenRampRow({
  step,
  typeClass,
  label,
  sample,
  size,
  lineHeight,
  case: upper = false,
  italic = false,
  underline = false,
  weights = false,
  font,
}) {
  const ref = useRef(null)
  const m = useMeasuredType(ref, `${step ?? typeClass}${font?.family}${weights}`)
  const letterSpacing = font?.tracking?.[step] != null ? `${font.tracking[step]}em` : undefined

  if (weights) {
    const type = { ...rampType(step), fontFamily: fontStack(font), letterSpacing }
    return (
      <div className="flex items-center gap-8 whitespace-nowrap">
        <p className={`m-0 w-50 shrink-0 font-extrabold text-auto ${fontClass(font)}`} style={type}>{label ?? step.toUpperCase()}</p>
        <div className="flex items-center gap-16">
          {(font?.weights ?? []).map((w) => (
            <p key={w.value} className={`m-0 text-auto ${fontClass(font)}`} style={{ ...type, fontWeight: w.value }}>{sample ?? (w.value < 400 ? 'Semi' : 'Bold')}</p>
          ))}
        </div>
      </div>
    )
  }

  /* a type class, or a set given as classes (`font.stepClass`), carries the family, size and line height itself */
  const stepCls = typeClass ?? (font?.stepClass ? `${font.stepClass}${step}` : '')
  const type = {
    ...(stepCls ? {} : rampType(step)),
    fontFamily: stepCls ? undefined : fontStack(font),
    letterSpacing,
  }
  const pct = m ? `${((m.raw.letterSpacing / m.raw.size) * 100).toFixed(1)}%` : ''
  const data = `m-0 text-[16px] leading-5 font-medium text-auto ${fontClass(font)}`

  return (
    /* a step's row is exactly the step's line height (the master's fixed height), so it meets its weights row */
    <div className={`${RAMP_COLUMNS} grid-rows-[minmax(0,1fr)]`} style={step ? { height: `var(--kol-ramp-line-height-${step})` } : undefined}>
      {typeClass
        ? <p className={`${data} truncate`}>{label ?? typeClass}</p>
        : <p className={`m-0 font-normal text-auto ${stepCls}`} style={type}>{label ?? step.toUpperCase()}</p>}
      <p
        ref={ref}
        className={`m-0 truncate font-normal text-auto ${stepCls} ${upper ? 'uppercase' : ''} ${italic ? 'italic' : ''} ${underline ? 'underline' : ''}`}
        style={type}
      >
        {sample ?? 'Jump really high'}
      </p>
      <p className={data} style={{ fontFamily: type.fontFamily }}>{size ?? (m ? +m.raw.size.toFixed(1) : '')}</p>
      <p className={data} style={{ fontFamily: type.fontFamily }}>{lineHeight ?? (m && !Number.isNaN(m.raw.lineHeight) ? +m.raw.lineHeight.toFixed(1) : '')}</p>
      <p className={data} style={{ fontFamily: type.fontFamily }}>{pct}</p>
    </div>
  )
}
