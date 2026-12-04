import {
  TypefaceHero,
  VariableFontSection,
  GlyphMetricsGrid,
  FoundryCharacterSets,
  FontPreviewSection,
} from '@kolkrabbi/kol-foundry'
import { SpecimenHeader } from '@kolkrabbi/kol-styleguide'
import { Table } from '@kolkrabbi/kol-component'

export const meta = {
  title: 'Type specimen',
  description:
    'The full type-specimen apparatus',
  category: 'foundry',
  featured: true,
  type: 'reference',
  status: 'active',
  updated: '2026-07-30',
  tags: ['domain/typography', 'pattern/blocks'],
}
export const stage = 'full'

/* FONT-ASSET CONTRACT
 * -------------------
 * The specimen renders in "Special Gothic" — the family already @font-face'd by
 * @kol/theme (one variable face, weight 400 to 700, no italic), so it EXISTS
 * in-repo and needs no extra asset. GlyphMetricsGrid parses REAL
 * metrics from the served static TTF at
 * /fonts/special-gothic/SpecialGothic-Regular.ttf via opentype.js (a peer
 * dep, dynamically imported): after a central `pnpm install` the baseline /
 * x-height / cap / ascender / descender overlay draws from the font's own OS/2 +
 * hhea tables; without opentype installed the grids still render, minus the
 * overlay lines. */

const FAMILY = "'Special Gothic', system-ui, sans-serif"
const METRICS_FONT_URL = '/fonts/special-gothic/SpecialGothic-Regular.ttf'

const TYPEFACE = {
  id: 'Special Gothic',
  displayName: 'Special Gothic',
  fontFamily: FAMILY,
  fontStyle: 'normal',
  category: 'Grotesque / Display',
  description: 'A high-contrast grotesque cut for headlines that need to carry a room.',
}

const STYLE_CONFIG = {
  fontFamily: FAMILY,
  badgeText: 'Special Gothic',
  styles: {
    hasWeight: true,
    hasWidth: false,
    hasItalic: false,
    weights: [
      { label: 'Regular', weight: 400, isDefault: true },
      { label: 'Medium', weight: 500 },
      { label: 'Semibold', weight: 600 },
      { label: 'Bold', weight: 700 },
    ],
  },
}

const PREVIEW_WEIGHTS = ['Regular', 'Medium', 'Semibold', 'Bold']

/* TypeScaleSection recipe — baked here rather than shipped as a component (per
 * the kit brief). A DS Table (simple variant) with a live Preview column that
 * renders the pangram at each stop's family/weight/size, capped at 20px so the
 * big stops stay in-row. */
const SCALE_ROWS = [
  { token: 'Display', weight: 700, size: 96, lh: '100%' },
  { token: 'H1', weight: 600, size: 64, lh: '104%' },
  { token: 'H2', weight: 600, size: 48, lh: '110%' },
  { token: 'H3', weight: 500, size: 32, lh: '116%' },
  { token: 'Body', weight: 400, size: 18, lh: '150%' },
  { token: 'Caption', weight: 400, size: 13, lh: '140%' },
]

const scaleColumns = (family) => [
  { header: 'Token', accessor: 'token', className: 'kol-table-cell-title' },
  { header: 'Weight', accessor: 'weight' },
  { header: 'Size / LH', accessor: 'sizelh', render: (r) => `${r.size} / ${r.lh}` },
  {
    header: 'Preview',
    accessor: 'preview',
    className: 'kol-table-cell-text',
    render: (r) => (
      <span
        style={{
          fontFamily: family,
          fontWeight: r.weight,
          fontSize: `${Math.min(r.size, 20)}px`,
          lineHeight: 1.2,
          whiteSpace: 'normal',
        }}
      >
        The quick brown fox
      </span>
    ),
  },
]

export default function FoundrySpecimenSet() {
  return (
    <div className="px-6 md:px-10">
      <TypefaceHero
        typeface={TYPEFACE}
        licenseNote="Free for personal and commercial use"
      />

      <VariableFontSection
        fontFamily={FAMILY}
        badgeText="Special Gothic"
        text="Variable"
        minWeight={400}
        maxWeight={700}
      />

      {/* Glyph inspector with parsed-metric overlay */}
      <section className="w-full py-12 lg:py-16">
        <div className="max-w-[var(--kol-content-shell)] mx-auto flex flex-col gap-8">
          <SpecimenHeader
            label="Glyph Metrics"
            size="sm"
            showDropdown={false}
            showWeightDropdown={false}
          />
          <GlyphMetricsGrid
            fontUrl={METRICS_FONT_URL}
            fontFamily={FAMILY}
            fontStyle="normal"
            initialGlyph="g"
          />
        </div>
      </section>

      <FoundryCharacterSets fontFamily={FAMILY} />

      <FontPreviewSection
        fontFamily={FAMILY}
        badgeText="Special Gothic"
        availableWeights={PREVIEW_WEIGHTS}
        initialWeight="Regular"
      />

      {/* TypeScaleSection recipe */}
      <section className="w-full py-12 lg:py-16">
        <div className="max-w-[var(--kol-content-shell)] mx-auto flex flex-col gap-8">
          <SpecimenHeader
            label="Type Scale"
            size="sm"
            showDropdown={false}
            showWeightDropdown={false}
          />
          <Table variant="simple" columns={scaleColumns(FAMILY)} rows={SCALE_ROWS} caption="Type scale" />
        </div>
      </section>
    </div>
  )
}
