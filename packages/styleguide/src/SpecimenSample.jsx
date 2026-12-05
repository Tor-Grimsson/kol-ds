/**
 * SpecimenSample — One caption and one sample. The library master `SpecimenSample` (Styleguide page, Samples section;
 * type-ramp plan 6.7), the atomic unit of the Specimen kit: an optional mono caption and one paragraph whose typography
 * is driven entirely by props via inline style. Stack several in a column (`flex flex-col`; the old `SpecimenSampleGroup`)
 * to show a scale, a weight range or a family; adjacent samples get a hairline (`.kol-type-sample + .kol-type-sample`).
 *
 * `horizontal` false (default): the caption above the sample, mono 12 at fg-48. True: the caption beside the sample,
 * left, in the sample's own type (the font sheet's weight rows), the two ends apart and no hairline (the Figma sheet
 * spaces its weight rows by gap alone).
 *
 * Moved from kol-foundry's `TypeSample` (2026-11-14, plan 7.5); `TypeSample` is the alias on the retirement ledger.
 * Presentational: arbitrary px values are the point, so props map to inline style. Label and children render verbatim.
 *
 * @param {string}    family     font family name (wrapped as `"family", sans-serif`); defaults to the KOL sans token
 * @param {string}    className  a class that sets the family instead (`family` is then not set inline)
 * @param {number}    weight     font-weight
 * @param {boolean}   italic     italic sample
 * @param {number}    size       font-size in px
 * @param {number}    lineHeight line-height in px; unitless 1.2 when unset
 * `meta` (the Specimen fold, 2026-12-04: the old `SpecimenSpec`, kol-foundry's `TypeSpecCard`): the font's metrics
 * beside the sample, a two-column type-spec row, a left panel of key/value pairs and the sample on the right, the
 * `label` as a corner caption. Single column on mobile; `240px + fluid` at lg. `meta` is arbitrary tuples, no fixed
 * metric schema.
 *
 * @param {string}    family     font family name (wrapped as `"family", sans-serif`); defaults to the KOL sans token
 * @param {string}    className  a class that sets the family instead (`family` is then not set inline)
 * @param {number}    weight     font-weight
 * @param {boolean}   italic     italic sample
 * @param {number}    size       font-size in px
 * @param {number}    lineHeight line-height in px; unitless 1.2 when unset
 * @param {string}    label      the caption (omit to hide; Figma `show caption`); with `meta`, the corner caption
 * @param {boolean}   horizontal caption beside the sample instead of above it
 * @param {Array<[string, ReactNode]>} meta  key/value rows beside the sample (Figma `meta`)
 * @param {ReactNode} children   the specimen text itself
 */
export default function SpecimenSample({
  family,
  className = '',
  weight = 400,
  italic = false,
  size = 32,
  lineHeight,
  label,
  horizontal = false,
  meta,
  children,
}) {
  const type = {
    fontFamily: className ? undefined : family ? `"${family}", sans-serif` : 'var(--kol-font-family-sans)',
    fontWeight: weight,
    fontStyle: italic ? 'italic' : 'normal',
    fontSize: `${size}px`,
    lineHeight: lineHeight ? `${lineHeight}px` : '1.2',
  }

  if (horizontal) {
    return (
      <div className="flex items-start justify-between gap-8">
        {label && <p className={`m-0 shrink-0 text-auto ${className}`} style={type}>{label}</p>}
        <p className={`kol-type-sample-body m-0 min-w-0 whitespace-pre-line text-auto ${className}`} style={type}>{children}</p>
      </div>
    )
  }

  const sample = (
    <div className="kol-type-sample py-6">
      {label && !meta && (
        <p className="kol-helper-12 tracking-wider text-meta m-0 mb-3">
          {label}
        </p>
      )}
      <p className={`kol-type-sample-body m-0 text-auto ${className}`} style={type}>
        {children}
      </p>
    </div>
  )

  if (!meta) return sample

  return (
    <div className="kol-type-spec relative py-12 border-t border-fg-08">
      {label && (
        <span className="kol-type-spec-label kol-helper-12 tracking-widest text-meta absolute top-4 left-0">
          {label}
        </span>
      )}
      <div className="kol-type-spec-row grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 items-start pt-6">
        <div className="kol-type-spec-meta flex flex-col">
          {meta.map(([key, value]) => (
            <div
              key={key}
              className="kol-type-spec-meta-row grid grid-cols-[auto_minmax(0,1fr)] gap-4 items-baseline py-2 border-b border-[var(--kol-fg-04)] last:border-b-0"
            >
              <span className="kol-helper-10 text-meta">{key}</span>
              <span className="kol-helper-10 text-strong text-right [overflow-wrap:anywhere]">{value}</span>
            </div>
          ))}
        </div>
        <div className="kol-type-spec-sample min-w-0">
          {sample}
        </div>
      </div>
    </div>
  )
}
