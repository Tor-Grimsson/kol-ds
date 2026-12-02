import { IconLoader } from '@kolkrabbi/kol-icons'

/* IconGlyph (was KolboxGlyph, utilities/kolboxGlyph.jsx, until plan-2026-11-29-one-set-fold W6; plan-2026-11-18-kolbox-system
 * W31.2 batch 4): your icons by the set's own name, 16 with the stroke lift (`.kol-icon-hairline`); every chevron 12 with
 * the dock chevron's stroke (`.kol-chevron`), whatever size is asked (28.6, his "chevrons too big"). The package's parts
 * draw it; not in the index: a host reaches it as `@kolkrabbi/kol-component/utilities/IconGlyph` for its loose glyphs
 * (plan-2026-11-19-kolbox-whats-left C9.2). */
export default function IconGlyph({ name, size = 16, className = '' }) {
  const chevron = name?.startsWith('chevron-')
  return <IconLoader name={name} size={chevron ? 12 : size} className={`${chevron ? 'kol-chevron' : 'kol-icon-hairline'} shrink-0 ${className}`} />
}
