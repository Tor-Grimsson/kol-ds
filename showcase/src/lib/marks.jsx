import KOLKRABBI_WORDMARK from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-wordmark.svg?raw'
import WORKSHOP_WORDMARK from '@kolkrabbi/kol-identity/svg/workshop/workshop-wordmark.svg?raw'
import { IconIdentity, KOL_IDENTITY_NAMES } from '@kolkrabbi/kol-identity'
import { IconLoader } from '@kolkrabbi/kol-icons'

const wordmark = (svg, title) => (
  <span className="inline-flex [&>svg]:h-6 [&>svg]:w-auto" role="img" aria-label={title} dangerouslySetInnerHTML={{ __html: svg }} />
)
export const KolkrabbiWordmark = () => wordmark(KOLKRABBI_WORDMARK, 'Kolkrabbi')
export const WorkshopWordmark = () => wordmark(WORKSHOP_WORDMARK, 'Workshop')

export const RailGlyph = (p) => (KOL_IDENTITY_NAMES.includes(p.name) ? <IconIdentity {...p} /> : <IconLoader {...p} />)
