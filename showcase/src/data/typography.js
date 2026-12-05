/**
 * Typography system — data + reasoning.
 *
 * Single source of truth for the /reference typography surface. Each section
 * carries its own table data, reasoning prose, and any token paths needed for
 * live CSS reads.
 *
 * Architecture: docs/kol-migration/locked/typography-system.md
 *
 * Pattern (consumed by src/pages/Reference.jsx):
 *   TYPOGRAPHY_SECTIONS = [
 *     {
 *       id: 'anchor-id',                  // PageSection id (must match sidebar)
 *       label: 'NN — type · subsection',  // PageSection label
 *       title: 'Section title',           // PageSection title
 *       intro: 'One-paragraph intro',     // PageSection body
 *       reasoning: 'Why we did it this way',  // optional rendered as kol-prose paragraph
 *       tables: [
 *         { caption, cols, rows }
 *       ],
 *     }
 *   ]
 *
 * Cells that render live CSS values use a `tokenName` field on the row + a
 * render function that calls resolveCssVar / resolveCssVarRaw at render time.
 * No hex / px values are duplicated here — only token paths.
 */

/* ============================================================================
 * Family tokens
 * ============================================================================ */

const familyCols = [
  { accessor: 'token',  header: 'Token' },
  { accessor: 'role',   header: 'Role' },
  { accessor: 'cut',    header: 'Cut' },
]

const familyRows = [
  { token: '--kol-font-family-sans',         role: 'Sans body',                       cut: 'Inter' },
  { token: '--kol-font-family-sans-tight',   role: 'Sans display (01–04)',            cut: 'TG Rot Tight' },
  { token: '--kol-font-family-sans-narrow',  role: 'Sans top headings (H1–H2, prose)', cut: 'TG Rot Narrow' },
  { token: '--kol-font-family-sans-compact', role: 'Sans mid (H2–H6, prose lede)',    cut: 'TG Rot Compact' },
  { token: '--kol-font-family-mono',         role: 'Mono everything',                 cut: 'JetBrains Mono' },
]

/* ============================================================================
 * Sans atomic — display / heading / body
 * ============================================================================ */

/* `cut` names the TG Rot cut alone — every row is sans, saying so
 * per-row was noise (2026-08-12 spec-table fix). Size/weight/LH/LS render
 * live off the class (LiveClassValue probe) — no literals. */
const sansDisplayRows = [
  { cls: '.kol-sans-display-01', tokenName: '--kol-text-display-01', cut: 'Tight' },
  { cls: '.kol-sans-display-02', tokenName: '--kol-text-display-02', cut: 'Tight' },
  { cls: '.kol-sans-display-03', tokenName: '--kol-text-display-03', cut: 'Tight' },
  { cls: '.kol-sans-display-04', tokenName: '--kol-text-display-04', cut: 'Tight' },
]

const sansHeadingRows = [
  { cls: '.kol-sans-heading-01', tokenName: '--kol-text-heading-01', cut: 'Narrow' },
  { cls: '.kol-sans-heading-02', tokenName: '--kol-text-heading-02', cut: 'Narrow' },
  { cls: '.kol-sans-heading-03', tokenName: '--kol-text-heading-03', cut: 'Compact' },
  { cls: '.kol-sans-heading-04', tokenName: '--kol-text-heading-04', cut: 'Compact' },
  { cls: '.kol-sans-heading-05', tokenName: '--kol-text-heading-05', cut: 'Compact' },
]

const sansBodyRows = [
  { cls: '.kol-sans-body-01', tokenName: '--kol-text-body-01', cut: 'Base' },
  { cls: '.kol-sans-body-02', tokenName: '--kol-text-body-02', cut: 'Base' },
  { cls: '.kol-sans-body-03', tokenName: '--kol-text-body-03', cut: 'Base' },
]

/* ============================================================================
 * Prose elements
 * ============================================================================ */

/* `cut` — Narrow/Compact name the TG Rot cut, Base is Inter, Mono is JetBrains;
 * the "sans-" prefix was per-row noise (2026-08-12 spec-table fix). */
const proseRows = [
  { role: 'Display',     class: '.kol-prose-display',        cut: 'Narrow',  weight: 500 },
  { role: 'Display (md)',class: '.kol-prose-display-md',     cut: 'Narrow',  weight: 500 },
  { role: 'Title',       class: '.kol-prose-title',          cut: 'Narrow',  weight: 500 },
  { role: 'H1',          class: '.kol-prose h1',             cut: 'Narrow',  weight: 500, tokenName: '--kol-text-heading-01' },
  { role: 'H2',          class: '.kol-prose h2',             cut: 'Compact', weight: 400, tokenName: '--kol-text-heading-03' },
  { role: 'H3',          class: '.kol-prose h3',             cut: 'Compact', weight: 400, tokenName: '--kol-text-heading-04' },
  { role: 'H4',          class: '.kol-prose h4',             cut: 'Compact', weight: 400, tokenName: '--kol-text-heading-05' },
  { role: 'H5',          class: '.kol-prose h5',             cut: 'Compact', weight: 500, tokenName: '--kol-text-heading-06' },
  { role: 'H6',          class: '.kol-prose h6',             cut: 'Compact', weight: 500, tokenName: '--kol-text-heading-06' },
  { role: 'Lede',        class: '.kol-prose-lede',           cut: 'Compact', weight: 400 },
  { role: 'Tagline',     class: '.kol-prose-tagline',        cut: 'Narrow',  weight: 500 },
  { role: 'Body',        class: '.kol-prose p',              cut: 'Base',    weight: 300 },
  { role: 'Quote',       class: '.kol-prose blockquote p',   cut: 'Base',    weight: 600 },
  { role: 'Cite',        class: '.kol-prose blockquote cite',cut: 'Base',    weight: 500 },
  { role: 'Label',       class: '.kol-prose-label',          cut: 'Mono',    weight: 500 },
  { role: 'Code (inline)',class: '.kol-prose code',          cut: 'Mono',    weight: 400 },
  { role: 'Code (block)', class: '.kol-prose pre',           cut: 'Mono',    weight: 400 },
  { role: 'List item',    class: '.kol-prose ul li',         cut: 'Base',    weight: 300 },
]

/* ============================================================================
 * Mono — kol-mono-N + kol-helper-N
 * ============================================================================ */

/* size/lh/weight/ls cells are MEASURED live from the loaded classes
 * (LiveClassValue probe) — literals are banned here (validate:foundations). */
const monoRows = [
  { cls: '.kol-mono-20' },
  { cls: '.kol-mono-16' },
  { cls: '.kol-mono-14' },
  { cls: '.kol-mono-12' },
  { cls: '.kol-mono-10' },
  { cls: '.kol-mono-8' },
]

const helperRows = [
  { cls: '.kol-helper-20' },
  { cls: '.kol-helper-16' },
  { cls: '.kol-helper-14' },
  { cls: '.kol-helper-12' },
  { cls: '.kol-helper-10' },
  { cls: '.kol-helper-8' },
]

/* App — kol-app-<role>: the app's twelve voices, Inter + mono, fixed sizes (float-everything W0.6,
 * 2026-11-04; `.kol-float-<role>` until the float fold, 2026-12-04). Measured live like the mono scales. */
const appRows = [
  { cls: '.kol-app-display' },
  { cls: '.kol-app-editorial' },
  { cls: '.kol-app-sheet' },
  { cls: '.kol-app-section' },
  { cls: '.kol-app-window' },
  { cls: '.kol-app-body-lg' },
  { cls: '.kol-app-body' },
  { cls: '.kol-app-panel' },
  { cls: '.kol-app-hint' },
  { cls: '.kol-app-label' },
  { cls: '.kol-app-timecode' },
  { cls: '.kol-app-ruler' },
]

/* ============================================================================
 * Cuts loaded (TG Rot, Special Gothic, Inter, JetBrains Mono, TG Malromur)
 * ============================================================================ */

const cutsRows = [
  { family: 'Inter',                  weights: '100 to 900, italic',          use: 'Body, prose container' },
  { family: 'TG Rot',                 weights: '100 to 900, width 64 to 172', use: 'The display face, every width' },
  { family: 'TG Rot Compact',         weights: '100 to 900, width 112.6',     use: 'Mid headings, prose lede' },
  { family: 'TG Rot Narrow',          weights: '100 to 500 and 700 to 900, width 87.4', use: 'Display, H1' },
  { family: 'TG Rot Tight',           weights: '672 to 900, width 64',        use: 'Display 01 to 04' },
  { family: 'Special Gothic',         weights: '400 to 700, width 75 to 125', use: 'The library sans set' },
  { family: 'Special Gothic Narrow',  weights: '400 to 700, width 75',        use: 'The special-gothic font mode: display, H1' },
  { family: 'Special Gothic Compact', weights: '400 to 700, width 81.7',      use: 'The special-gothic font mode: mid headings, prose lede' },
  { family: 'Special Gothic Tight',   weights: '400, width 75',               use: 'The special-gothic font mode: display 01 to 04' },
  { family: 'TG Malromur',            weights: '300 to 900, italic',          use: 'The malromur font mode: every sans token' },
  { family: 'JetBrains Mono',        weights: '400 / 500 / 500i / 600',        use: 'Mono — body, helpers, prose code' },
]

/* ============================================================================
 * Reading-importance descriptors — 6-stop ink hierarchy
 *
 * Aliases over the numeric --kol-fg-NN primitives (those live under
 * UI Colors / Opacity primitives). Descriptor names stay here because they're
 * a typography concern: subtle/meta de-emphasize, body anchors running copy,
 * lede/strong/shout/scream/emphasis amplify. Eight roles since 2026-08-01;
 * the naming shifts from document roles to volume at 88.
 * ============================================================================ */

const opacityDescriptorRows = [
  { name: 'subtle',   pct: 24,  token: '--kol-fg-subtle',   role: 'Dividers, disabled hints, faintest visible' },
  { name: 'meta',     pct: 48,  token: '--kol-fg-meta',     role: 'Labels, captions' },
  { name: 'body',     pct: 64,  token: '--kol-fg-body',     role: 'The resting ink — running copy, links' },
  { name: 'lede',     pct: 72,  token: '--kol-fg-lede',     role: 'Between resting ink and strong' },
  { name: 'strong',   pct: 80,  token: '--kol-fg-strong',   role: 'Emphasized body, <strong>, section eyebrows' },
  { name: 'shout',    pct: 88,  token: '--kol-fg-shout',    role: 'Chrome that has to cut through' },
  { name: 'scream',   pct: 96,  token: '--kol-fg-scream',   role: 'The loudest thing that is not full ink' },
  { name: 'emphasis', pct: 100, token: '--kol-fg-emphasis', role: 'Headings, max ink, the active row' },
]

/* Descriptors are text-only as of 2026-04-30. The bg-* / border-* / ring-*
 * descriptor families were dropped — consumers reach for numeric --kol-fg-NN
 * classes (bg-fg-08, border-fg-12, etc.) instead. */

/* ============================================================================
 * Sections export (consumed by Reference.jsx)
 * ============================================================================ */

export const TYPOGRAPHY_SECTIONS = [
  {
    id: 'sans-families',
    label: '10 — type · families',
    title: 'Family tokens',
    intro:
      "Three sans cuts and one mono. Edit a family token to swap any cut " +
      "without touching consumers.",
    reasoning:
      "TG Rot is one variable face, weight 100 to 900 and width 64 to 172; " +
      "the daily surface anchors on Inter for body and three TG Rot widths: " +
      "Narrow for top-of-scale, Compact for mid, Tight for display. " +
      "Mono is single-cut by design — JetBrains Mono is the entire mono surface.",
    tables: [
      { caption: 'Family tokens', columns: familyCols, rows: familyRows },
    ],
  },

  {
    id: 'sans-atomic',
    label: '11 — type · sans atomic',
    title: 'Sans atomic classes',
    intro:
      "Display, heading, body — explicit per-element classes for chrome / " +
      "page sections. Distinct from .kol-prose, which cascades into HTML " +
      "elements for rich-text containers.",
    reasoning:
      "Numbered tokens (01–06), not t-shirt sizes. Numbers describe a fixed " +
      "position in the scale (01 = anchor, ascending = smaller); t-shirt names " +
      "carry no ordering, you have to remember which is bigger. 01 = largest " +
      "follows HTML's H1 = biggest convention. Class prefix is family-first " +
      "(.kol-sans-) to mirror mono naming and read naturally — \"the sans " +
      "system, display role, stop 01\". H1 and H2 use Narrow (condensed for " +
      "impact — the boundary moved down one rung 2026-08-12); H3–H5 use Compact " +
      "(slightly wider, mid-tier); body uses base. Atomic body " +
      "weight is 400 (regular) for chrome; prose body is 300 (light) for " +
      "editorial reading copy — different defaults per context.",
    tables: [
      { caption: 'Display', columns: 'sans', rows: sansDisplayRows },
      { caption: 'Heading', columns: 'sans', rows: sansHeadingRows },
      { caption: 'Body',    columns: 'sans', rows: sansBodyRows },
    ],
  },

  {
    id: 'prose',
    label: '12 — type · prose',
    title: 'Prose container',
    intro:
      ".kol-prose is a rich-text container that cascades to native HTML " +
      "elements (h1–h6, p, ul, blockquote, code, pre). Wrap CMS / blog / " +
      "markdown output in it; the container styles every element via " +
      "descendant selectors. Each row below renders the real element inside " +
      "a real .kol-prose container (the self-contained .kol-prose-* heads " +
      "render standalone, per their contract) and measures that rendered " +
      "node live — loaded face, weight, size, leading, tracking — beside " +
      "the spec, so rendered-vs-spec drift is visible per row.",
    reasoning:
      "H2 intentionally skips heading-02 (40px) and uses heading-03 (32px). " +
      "48 → 40 reads as \"same family\"; 48 → 32 reads as \"structural break\" " +
      "— better visual rhythm at H1 → H2. H6 ships uppercase with tracking " +
      "by default since H6 is rare and benefits from a label-like rendering. " +
      "Code (inline + block) consumes the mono token so a future swap cascades " +
      "into prose code automatically.",
    tables: [
      { caption: 'Prose elements', columns: 'prose', rows: proseRows },
    ],
  },

  {
    id: 'mono',
    label: '13 — type · mono',
    title: 'Mono',
    intro:
      "JetBrains Mono. Two scales at the same px stops, distinguished by " +
      "intent + visual weight. .kol-mono-N for multi-line body / values " +
      "(weight 400, with leading). .kol-helper-N for single-line labels " +
      "(weight 500, line-height 1, letter-spaced).",
    reasoning:
      "Same px size, different weight = visible hierarchy without size-jumps. " +
      "Common pattern: a label sits above a control or value at the same stop " +
      "— label is helper (medium), control text is mono (regular). Both 12px, " +
      "but the label \"reads first\" by weight. Tight UI grids stay compact " +
      "without further compressing sizes. Px-literal suffixes (10/12/14/16/20) " +
      "instead of numbered indices because mono is utility chrome where exact " +
      "px matters — the number IS the value, no decoder ring. Wider letter-" +
      "spacing (0.10em) on the smallest two stops is a typographic principle: " +
      "sub-12px mono needs more tracking to stay legible.",
    tables: [
      { caption: '.kol-mono-N — body / values, weight 400, with leading', columns: 'mono', rows: monoRows },
      { caption: '.kol-helper-N — labels, weight 500, line-height 1, letter-spaced', columns: 'mono', rows: helperRows },
    ],
  },

  {
    id: 'app',
    label: '14 — type · app',
    title: 'App roles',
    intro:
      "Inter for the interface, JetBrains Mono for precision: the app's " +
      "twelve voices, .kol-app-<role>, at fixed sizes. Carried from the " +
      "float exploration (style-float--kol-ds-ui, 2026-11-04); the family " +
      "token is --kol-font-family-sans. Until 2026-12-04 they were the float " +
      "style's .kol-float-<role>, which stay as aliases until 2027-01-03.",
    reasoning:
      "An app surface is a window over a scene, so its type is control-sized " +
      "and fixed — it never steps with the breakpoints the way the sans sets " +
      "do. Display and editorial are the canvas's own voice; the rest are the " +
      "chrome's. Timecode and ruler stay mono because digits must line up.",
    tables: [
      { caption: '.kol-app-<role> — Inter 400 / 300 / 500 and mono 400, fixed', columns: 'mono', rows: appRows },
    ],
  },

  {
    id: 'opacity',
    label: '14 — type · reading hierarchy',
    title: 'Reading hierarchy (descriptors)',
    intro:
      "Eight-stop ink hierarchy: subtle / meta / body / lede / strong / shout / scream / emphasis. " +
      "Aliases over the numeric --kol-fg-NN ramp (UI Colors / Opacity " +
      "primitives). Pick descriptors when intent matters; pick numeric stops " +
      "when exact percentage matters. Text-only — bg / border / ring " +
      "descriptor families retired 2026-04-30 (consumers used numeric stops).",
    reasoning:
      "Five stops anchor the typography reading hierarchy. The retired " +
      "`mute` (32%) sat awkwardly between subtle (24%, dividers) and meta " +
      "(48%, labels) and had zero component consumers. Descriptors are now " +
      "text-only — for surface tints, borders, and rings, reach for the " +
      "numeric --kol-fg-NN family (bg-fg-08, border-fg-12, etc.).",
    tables: [
      { caption: '5-stop semantic descriptors', columns: 'descriptors', rows: opacityDescriptorRows },
    ],
  },

  {
    id: 'cuts',
    label: '15 — type · cuts loaded',
    title: 'Cuts loaded',
    intro:
      "Font families currently @font-face declared. TG Rot, Special Gothic and Inter " +
      "live in kol-typography.css; JetBrains Mono lives in kol-typography-mono.css; " +
      "TG Malromur lives in kol-typography-modes.css. A face loads only when a page " +
      "uses it: the Special Gothic cuts and TG Malromur only under their data-font mode.",
    reasoning:
      "Tier-canonical cuts (sans base, sans-narrow, sans-compact, mono) drive " +
      "the daily atomic + prose surface. Narrow, Compact and Tight are the one " +
      "TG Rot file pinned to a width, so every cut costs one download " +
      "(ttf, font-display: swap).",
    tables: [
      { caption: 'Cuts loaded', columns: 'cuts', rows: cutsRows },
    ],
  },
]
