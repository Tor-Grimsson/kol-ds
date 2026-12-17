/**
 * Color system — data + reasoning.
 *
 * Single source of truth for the /reference color surface. Two top-level
 * groups:
 *
 *   THEME_COLORS_SECTIONS  — the theme's accent and its base colours
 *   UI_COLORS_SECTIONS     — chrome layer:    surface · state · absolute ·
 *                            fg-* opacity primitives · fg-* class families
 *
 * Architecture: docs/kol-migration/locked/color-system.md
 *
 * Pattern (consumed by src/pages/Reference.jsx, mirrors typography.js):
 *   { id, label, title, intro, reasoning?, tables: [{ caption, columns, rows }] }
 *
 * `columns` is a string key resolved by COLOR_COLUMNS in Reference.jsx
 * (JSX render funcs can't live in pure data files; that's the bridge).
 */
import { BASE_RAMPS, BASE_THEMES } from '../lib/bases.js'

const baseRows = (theme) => BASE_RAMPS
  .filter((r) => r.theme === theme)
  .flatMap((r) => r.stops.map((s) => ({ token: s.token, note: '' })))

const aliasRows = [
  { token: '--kol-accent-primary',      resolvesTo: '--kol-base-default-blue-670', use: 'Dominant identity color (kicker, link, accent-tinted text)' },
  { token: '--kol-accent-on-primary',   resolvesTo: '--kol-base-default-grey-1000', use: 'Ink that goes on top of accent-primary' },
  { token: '--kol-accent-secondary',    resolvesTo: '--kol-accent-primary', use: 'Secondary identity color' },
  { token: '--kol-accent-on-secondary', resolvesTo: '--kol-accent-on-primary', use: 'Ink that goes on top of accent-secondary' },
]

const surfaceRows = [
  { token: '--kol-surface-primary',    use: 'Page background' },
  { token: '--kol-surface-on-primary', use: 'Text on page (text-auto)' },
  { token: '--kol-surface-secondary',  use: 'Raised surface (cards, panels)' },
  { token: '--kol-surface-tertiary',   use: 'Elevated tier' },
  { token: '--kol-surface-inverse',    use: 'Inverted panel (.bg-surface-inverse)' },
  { token: '--kol-surface-on-inverse', use: 'Text on inverse panel' },
]

const stateRows = [
  { state: 'error',   sample: 'Submission blocked', token: '--ui-error',   use: 'Destructive, blocking, invalid' },
  { state: 'warning', sample: 'Attention needed',   token: '--ui-warning', use: 'Caution, attention required' },
  { state: 'info',    sample: 'Heads up',           token: '--ui-info',    use: 'Neutral system message' },
  { state: 'success', sample: 'Confirmed',          token: '--ui-success', use: 'Confirmation, completion' },
]

const absoluteRows = [
  { token: '--kol-color-ab-black', note: 'Strict black. Sunken role (e.g., marquee bg).' },
  { token: '--kol-color-ab-white', note: 'Strict white. On-imagery cream button text.' },
]

const fgPrimitiveRows = [
  { token: '--kol-fg-01', utility: 'text-fg-01 / bg-fg-01 / border-fg-01', use: 'Barely visible — texture, near-invisible washes' },
  { token: '--kol-fg-02', utility: 'text-fg-02 / bg-fg-02 / border-fg-02', use: 'Faint background tint' },
  { token: '--kol-fg-04', utility: 'text-fg-04 / bg-fg-04 / border-fg-04', use: 'Code block bg, very subtle fill' },
  { token: '--kol-fg-08', utility: 'text-fg-08 / bg-fg-08 / border-fg-08', use: 'Hairlines, dividers, default border (workhorse)' },
  { token: '--kol-fg-12', utility: 'text-fg-12 / bg-fg-12 / border-fg-12', use: 'Soft borders, hover-state bgs' },
  { token: '--kol-fg-16', utility: 'text-fg-16 / bg-fg-16 / border-fg-16', use: 'Faint elements, secondary borders' },
  { token: '--kol-fg-24', utility: 'text-fg-24 / bg-fg-24 / border-fg-24 (≈ text-subtle)', use: 'Disabled hints, lightest descriptor stop' },
  { token: '--kol-fg-32', utility: 'text-fg-32 / bg-fg-32 / border-fg-32',   use: 'Dim labels, quiet UI hints' },
  { token: '--kol-fg-40', utility: 'text-fg-40 / border-fg-40',                            use: 'Outline-button border' },
  { token: '--kol-fg-48', utility: 'text-fg-48 / bg-fg-48 / border-fg-48 (≈ text-meta)',   use: 'Labels, eyebrows, captions' },
  { token: '--kol-fg-64', utility: 'text-fg-64 / bg-fg-64 / border-fg-64 (≈ text-body)',   use: 'Running copy, link default' },
  { token: '--kol-fg-80', utility: 'text-fg-80 / bg-fg-80 / border-fg-80 (≈ text-strong)', use: 'Lede paragraphs, emphasized body, <strong>' },
  { token: '--kol-fg-88', utility: 'text-fg-88 / border-fg-88',                            use: 'Near-emphasis (rarely needed; prefer text-emphasis)' },
  { token: '--kol-fg-96', utility: 'text-fg-96',                                            use: 'Strong text just below full ink' },
]

const fgInverseRows = [
  { token: '--kol-fg-inverse-80', utility: 'text-fg-inverse-80 / bg-fg-inverse-80 / border-fg-inverse-80', use: 'Lede paragraphs, emphasized body, <strong>' },
]

const oqStandardRows = [
  { token: '--kol-oq-01', utility: 'text-oq-01 / bg-oq-01 / border-oq-01', use: 'Barely visible — texture, near-invisible washes' },
  { token: '--kol-oq-02', utility: 'text-oq-02 / bg-oq-02 / border-oq-02', use: 'Faint background tint' },
  { token: '--kol-oq-04', utility: 'text-oq-04 / bg-oq-04 / border-oq-04', use: 'Code block bg, very subtle fill' },
  { token: '--kol-oq-08', utility: 'text-oq-08 / bg-oq-08 / border-oq-08', use: 'Hairlines, dividers, default border (workhorse)' },
  { token: '--kol-oq-12', utility: 'text-oq-12 / bg-oq-12 / border-oq-12', use: 'Soft borders, hover-state bgs' },
  { token: '--kol-oq-16', utility: 'text-oq-16 / bg-oq-16 / border-oq-16', use: 'Faint elements, secondary borders' },
  { token: '--kol-oq-24', utility: 'text-oq-24 / bg-oq-24 / border-oq-24', use: 'Disabled hints, lightest descriptor stop' },
  { token: '--kol-oq-32', utility: 'text-oq-32 / bg-oq-32 / border-oq-32', use: 'Dim labels, quiet UI hints' },
  { token: '--kol-oq-40', utility: 'text-oq-40 / bg-oq-40 / border-oq-40', use: 'Outline-button border' },
  { token: '--kol-oq-48', utility: 'text-oq-48 / bg-oq-48 / border-oq-48', use: 'Labels, eyebrows, captions' },
  { token: '--kol-oq-64', utility: 'text-oq-64 / bg-oq-64 / border-oq-64', use: 'Running copy, link default' },
  { token: '--kol-oq-80', utility: 'text-oq-80 / bg-oq-80 / border-oq-80', use: 'Lede paragraphs, emphasized body, <strong>' },
  { token: '--kol-oq-88', utility: 'text-oq-88 / bg-oq-88 / border-oq-88', use: 'Near-emphasis (rarely needed; prefer text-emphasis)' },
  { token: '--kol-oq-96', utility: 'text-oq-96 / bg-oq-96 / border-oq-96', use: 'Strong text just below full ink' },
]

const oqInverseRows = [
  { token: '--kol-oq-inverse-48', utility: 'text-oq-inverse-48 / bg-oq-inverse-48 / border-oq-inverse-48', use: 'Labels, eyebrows, captions' },
]

const fgFamilyRows = [
  { property: 'text-fg-NN',   example: 'text-fg-08',   hover: 'hover:text-fg-08',   use: 'Foreground ink — paragraph color, link color, currentColor for icons' },
  { property: 'bg-fg-NN',     example: 'bg-fg-12',     hover: 'hover:bg-fg-12',     use: 'Surface tint — panel fills, chip bg, hover overlays' },
  { property: 'border-fg-NN', example: 'border-fg-08', hover: 'hover:border-fg-08', use: 'Borders, dividers, hairlines' },
]

export const THEME_COLORS_SECTIONS = [
  {
    id: 'accent',
    label: '01 — accent',
    title: 'Accent',
    intro:
      "One accent per theme. The primary names the theme's base; the secondary " +
      "names alias the primary.",
    tables: [
      { caption: 'Accent', columns: 'alias', rows: aliasRows },
    ],
  },
  {
    id: 'bases',
    label: '02 — bases',
    title: 'Base colours',
    intro:
      "Every theme colour names one of these (kol-color-bases.css): a set per " +
      "theme, named by theme, hue and step, the step the OKLCH lightness times " +
      "1000. Hex values resolve live.",
    tables: BASE_THEMES.map((theme) => (
      { caption: theme, columns: 'ramp', rows: baseRows(theme) }
    )),
  },
]

export const UI_COLORS_SECTIONS = [
  {
    id: 'surface',
    label: '05 — ui · surface',
    title: 'Surface',
    intro:
      "Mode-flipping surface tokens. Light/dark columns show the resolved value " +
      "at each theme.",
    reasoning:
      "Four tiers — primary (page), secondary (cards), tertiary (elevated), " +
      "inverse (flipped panel). Each ships with an on-* companion so contrast " +
      "is contractually paired. .bg-surface-inverse cascades the swap so child " +
      "components inherit inverted ink without re-resolving.",
    tables: [
      { caption: 'Surface', columns: 'surface', rows: surfaceRows },
    ],
  },
  {
    id: 'state',
    label: '06 — ui · state',
    title: 'State',
    intro:
      "System state colors. Mode-flipped (light column shows light-mode hex).",
    reasoning:
      "Deliberately disconnected from the brand ramps — UI states carry " +
      "universal semantic meaning (red = error, yellow = warning) external to " +
      "brand identity. Wiring them through brand colors would either " +
      "compromise the brand or produce weird states.",
    tables: [
      { caption: 'State', columns: 'state', rows: stateRows },
    ],
  },
  {
    id: 'absolute',
    label: '07 — ui · absolute',
    title: 'Absolute',
    intro:
      "Mode-invariant primitives. Don't participate in the surface flip contract.",
    tables: [
      { caption: 'Absolute', columns: 'ramp', rows: absoluteRows },
    ],
  },
  {
    id: 'fg-primitives',
    label: '08 — ui · opacity primitives',
    title: 'Opacity primitives (--kol-fg-NN)',
    intro:
      "14-stop numeric foreground ramp. Each token is a color-mix expression " +
      "over --kol-surface-on-primary, so opacity tokens auto-contrast-flip on " +
      ".bg-surface-inverse without re-declaration at consumer sites.",
    reasoning:
      "Numeric stops (01, 02, 04, 08, 12, 16, 24, 32, 40, 48, 64, 80, 88, 96) " +
      "are mechanical infrastructure — pick by precision (text-fg-08 for a " +
      "hairline divider, border-fg-12 for a soft panel edge). The 5-stop " +
      "ink-hierarchy descriptors (subtle / meta / body / strong / emphasis) " +
      "under Typography alias these primitives for text-only — pick those " +
      "when intent matters more than exact percentage. Two tiers ship: " +
      "standard (fg-NN, on primary surface) and inverse (fg-inverse-NN, on " +
      "inverse surface) plus an absolute tier (fg-ab-NN, theme-" +
      "invariant black) for one-off use.",
    tables: [
      { caption: 'Numeric primitives — 14 stops, standard tier', columns: 'fg-primitives', rows: fgPrimitiveRows },
      { caption: 'Inverse tier — married 1:1 to fg-NN, inked with --kol-surface-on-inverse', columns: 'fg-primitives', rows: fgInverseRows },
    ],
  },
  {
    id: 'fg-families',
    label: '09 — ui · opacity classes',
    title: 'Opacity class families',
    intro:
      "Three property prefixes, same numeric suffix. .text-fg-NN / .bg-fg-NN / " +
      ".border-fg-NN cover ink, fill, and stroke. Hover variants exist for all " +
      "three.",
    reasoning:
      "Three property prefixes — text / bg / border. Ring families " +
      "(numeric and descriptor) were retired 2026-04-30 along with the " +
      "broader bg/border descriptor cleanup. By usage audit: text-fg-* " +
      "(594 refs), border-fg-* (188 refs), bg-fg-* (184 refs) — the " +
      "workhorses of the entire chrome system.",
    tables: [
      { caption: 'Numeric class families', columns: 'fg-families', rows: fgFamilyRows },
    ],
  },
  {
    id: 'oq-primitives',
    label: '10 — ui · opaque neutrals',
    title: 'Opaque neutrals (--kol-oq-NN)',
    intro:
      "The solid mirror of the fg-* ramp (formerly the opacity-hex family, " +
      "renamed oq). Same 14 stops, same ink — mixed into the surface instead " +
      "of into transparent. oq is a baked grey, not a transparency: use it " +
      "when a fill must hide what's behind it (cover layers, chips over " +
      "media, filled-control hover states).",
    reasoning:
      "fg → color-mix(ink NN%, transparent) — alpha; the background bleeds " +
      "through. oq → color-mix(ink NN%, surface) — opaque; flattened onto " +
      "the surface. Married 1:1 per stop, and each tier carries its own " +
      "inverse twin, so the full neutral system is two married pairs sharing " +
      "one 14-stop scale. Auto-themes for free: both mix inputs flip in dark " +
      "mode, so there are no hardcoded light/dark blocks. Hover variants " +
      "exist for bg (hover:bg-oq-NN, hover:bg-oq-inverse-NN).",
    tables: [
      { caption: 'Standard tier — ink-on-primary flattened onto the primary surface', columns: 'fg-primitives', rows: oqStandardRows },
      { caption: 'Inverse tier — married 1:1 to oq-NN, flattened onto the inverse surface', columns: 'fg-primitives', rows: oqInverseRows },
    ],
  },
]
