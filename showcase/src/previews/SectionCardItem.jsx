import { SectionCardItem } from '@kolkrabbi/kol-component'

export const frame = 260

export const stage = 'lg'

const Glyph = (
  <svg
    viewBox="0 0 48 48"
    className="h-full w-full text-emphasis"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
  >
    <rect x="8" y="8" width="32" height="32" rx="4" />
    <path d="M8 20h32M20 20v20" />
  </svg>
)

const gradient =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#6C5CE7"/><stop offset="1" stop-color="#00B894"/>' +
      '</linearGradient></defs><rect width="320" height="200" fill="url(#g)"/></svg>'
  )

export default function SectionCardItemPreview() {
  return (
    <div className="flex flex-col md:flex-row gap-8 w-full">
      <SectionCardItem title="Ligatures" description="Contextual and discretionary ligatures for improved readability" className="flex-1" />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex w-full flex-col gap-8">
    <div className="flex flex-col md:flex-row gap-8 w-full">
      <SectionCardItem title="Designer" description="Tor Grimsson" icon="foundation" className="flex-1" />
    </div>
    <div className="flex w-full flex-col gap-6 md:h-72 md:flex-row">
      <SectionCardItem
        title="Design tokens"
        icon="grid"
        visual={Glyph}
        description="Themeable primitives, one source of truth."
      />

      <SectionCardItem
        title="Documentation"
        icon="book-open"
        visual={gradient}
        imageAspectRatio="10/6"
        description="Guides, API tables, and live previews."
        href="https://example.com"
        backgroundColor="bg-surface-secondary"
      />

      <SectionCardItem
        title="Iconography"
        icon="scribble"
        description="One loader, every glyph on demand."
      />
    </div>
    </div>
  )
}
