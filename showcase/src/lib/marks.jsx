import KOLKRABBI_WORDMARK from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-wordmark.svg?raw'
import WORKSHOP_WORDMARK from '@kolkrabbi/kol-identity/svg/workshop/workshop-wordmark.svg?raw'
import { IconIdentity, KOL_IDENTITY_NAMES } from '@kolkrabbi/kol-identity'
import { IconLoader } from '@kolkrabbi/kol-icons'

/* The wordmarks the showcase passes to the workshop shell's two slots (`siteMark`, `mark`, kol-workshop 0.50.0): its own
 * marks, read from kol-identity (plan-2026-12-05-brand-side-leaves-foundry-retires W5.1), drawn 24 tall as the shell's
 * built-in ones were */
const wordmark = (svg, title) => (
  <span className="inline-flex [&>svg]:h-6 [&>svg]:w-auto" role="img" aria-label={title} dangerouslySetInnerHTML={{ __html: svg }} />
)
export const KolkrabbiWordmark = () => wordmark(KOLKRABBI_WORDMARK, 'Kolkrabbi')
export const WorkshopWordmark = () => wordmark(WORKSHOP_WORDMARK, 'Workshop')

/* The rails' renderer (`iconComponent`, kol-workshop ShellRail, 2026-12-05): a mark's name draws from kol-identity, every
 * other name from kol-icons, so the showcase's own marks never go through a base by name (apps/layouts' RailGlyph, the same) */
export const RailGlyph = (p) => (KOL_IDENTITY_NAMES.includes(p.name) ? <IconIdentity {...p} /> : <IconLoader {...p} />)
