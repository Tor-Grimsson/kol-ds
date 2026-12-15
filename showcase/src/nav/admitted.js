/**
 * admitted.js — THE admission gate (quarantine plan, phase 1).
 *
 * The sidebar is DERIVED (roster.js from the package barrels, shell-nav.js from
 * the surface list), so quarantine cannot be a hand-edit of a nav array — it has
 * to be a gate on the derivation. This is that gate, and it is the only
 * hand-authored part of it: same seam and same spirit as classification.js.
 *
 * The rule the plan set: no surface is shown before its rule is written. A
 * category appears in the shell when — and only when — its key is in ADMITTED,
 * and it gets there after HE looks at it and says yes. Readmitting is one line;
 * so is sending something back.
 *
 * Quarantine gates the SIDEBAR, never existence. Every held route still
 * resolves, still renders, and still answers ⌘K by name (2026-07-30
 * reachability rule) — it is held out of the tree, not deleted from the app.
 * The holding page at /quarantine links each one.
 */

export const ADMITTED = new Set([
  'foundations',
  'documentation',
  'operations',
  'icons',
  'atoms',
  'molecules-organisms',
  'packages',
  'blocks-sets',
  'docs',
  'search',
  'references',
  'apps',
  'templates',
])

export const CATEGORIES = [
  {
    key: 'foundations',
    label: 'Foundations',
    surfaces: [],
    chapters: ['01-foundations'],
    categories: [],
    rule: 'docs/documentation/01-foundations/05-layout-systems.md',
    awaits: 'R3 · width — content kind → wrapper, enforced by `pnpm validate:width`',
    why: 'Everything downstream cites it, so it is admitted first.',
  },
  {
    key: 'icons',
    label: 'Icons',
    surfaces: [],
    chapters: ['02-icons'],
    categories: ['icons'],
    rule: 'docs/documentation/04-compositions/02-shells.md',
    awaits: 'R2 · rail — satisfied; ramp, keyline overlay and BG toggle verified live 2026-08-09',
    why: 'The MODE toggle is RULED DEAD (2026-08-09): the v1 set is single-voice by design — the variant prop was culled at kol-icons 0.8.0 and the page already renders honestly without it.',
  },
  {
    key: 'documentation',
    label: 'Documentation',
    surfaces: ['documentation'],
    chapters: ['*'],
    categories: [],
    rule: 'docs/documentation/INDEX.md',
    awaits: 'R4 · metadata — one dialect, enforced by `pnpm validate:frontmatter`',
    why: 'The generated usage catalog left the vault 2026-07-31; the panel, the tag colours and the graph entry are landed but unchecked.',
  },
  {
    key: 'atoms',
    label: 'Atoms',
    surfaces: [],
    categories: ['atoms'],
    rule: 'docs/documentation/03-components/02-placement.md',
    awaits: 'R1 · membership — the 2026-08-09 pass over all 239 exports; ledger in 02-placement.md § The pass',
    why: 'ExitPreview stays flagged and its page now says so (MEMBERSHIP_FLAGS); the other 40 atoms keep.',
  },
  {
    key: 'molecules-organisms',
    label: 'Molecules + organisms',
    surfaces: [],
    categories: ['molecules', 'organisms', 'utilities'],
    rule: 'docs/documentation/03-components/02-placement.md',
    awaits: 'R1 · membership — same 2026-08-09 pass',
    why: 'All kept; preview gaps (PopoverPanel, the five color-tool molecules) recorded as gaps, not failures.',
  },
  {
    key: 'packages',
    label: 'Framework, workshop, flat packages',
    surfaces: [],
    categories: [
      'fw-chrome', 'fw-structure', 'fw-behavior',
      'workshop', 'dashboards', 'chess',
      'content', 'store', 'misc',
    ],
    rule: 'docs/documentation/03-components/02-placement.md',
    awaits: 'R1 · membership — same 2026-08-09 pass, per package',
    why: 'Package-tier membership is ARCHITECTURE §3\'s recorded decision; TagModeGate (orphaned mount) and AlternativeControlsMock (preview harness) flagged, their pages say so.',
  },
  {
    key: 'blocks-sets',
    label: 'Blocks + Sets',
    surfaces: ['blocks', 'sets', 'cards'],
    categories: [],
    rule: 'docs/documentation/04-compositions/01-blocks-and-sets.md',
    awaits: 'R4 · metadata — verified 2026-08-09: all 31 modules (22 blocks + 9 sets) carry the full contract',
    why: 'One chrome owner confirmed: both surfaces render CollectionPage → BlockViewer → PreviewCard at one width.',
  },
  {
    key: 'docs',
    label: 'Docs',
    surfaces: ['docs'],
    categories: [],
    rule: 'docs/operations/03-showcase/04-surface-rules.md',
    awaits: 'rule written 2026-08-09 — living standards pages; absorption into the vault rejected (their bodies mount React)',
    why: 'Shell & Layout, Menus, Loaders, Type roles — a surface of their own in the Tools group, frontmatter on the R4 contract.',
  },
  {
    key: 'search',
    label: 'Search',
    surfaces: ['search'],
    categories: [],
    rule: 'docs/operations/03-showcase/04-surface-rules.md',
    awaits: 'rule written 2026-08-09 — the page form of the ⌘K overlay: one item source, one matcher',
    why: 'Placed in the Tools group; it reads buildShellSearchItems(), so it cannot drift from the modal.',
  },
  {
    key: 'references',
    label: 'References',
    surfaces: ['references'],
    categories: [],
    rule: 'docs/operations/03-showcase/04-surface-rules.md',
    awaits: 'rule written 2026-08-09 — generated measurement, no hand-authored rows',
    why: 'Placed in the Tools group beside Search; built from usage-index + token-index, so it cannot rot.',
  },
  {
    key: 'templates',
    label: 'Templates',
    surfaces: ['templates'],
    categories: [],
    rule: '.kol/llm-context/plan-2026-10-17-icon-gallery-and-references.md',
    awaits: 'nothing structural — one page per template and per block, generated from the registry',
    why: 'The page layer: a template names its header, its blocks, what it is built from and who uses it.',
  },
  {
    key: 'apps',
    label: 'Apps',
    surfaces: ['apps'],
    categories: [],
    rule: 'docs/operations/07-apps-tier/INDEX.md',
    awaits: 'nothing structural — an index of the apps tier, one row per app',
    why: 'The only door from the showcase to the apps; each row is a full-page link to /apps/<name>/.',
  },
  {
    key: 'operations',
    label: 'Operations',
    surfaces: [],
    chapters: ['01-release', '02-workbench', '03-showcase', '04-content-pipeline', '05-reference-graph'],
    categories: [],
    rule: 'docs/operations/04-content-pipeline/INDEX.md',
    awaits: 'nothing structural — repo machinery, and the content pipeline that documents this gate lives in it',
    why: 'Held only because no category is admitted before he has looked at it. Its own chapters, its own key.',
  },
]

const BY_SURFACE = new Map()
const BY_CATEGORY = new Map()
const BY_CHAPTER = new Map()
for (const c of CATEGORIES) {
  for (const s of c.surfaces) BY_SURFACE.set(s, c.key)
  for (const k of c.categories) BY_CATEGORY.set(k, c.key)
  for (const ch of c.chapters ?? []) BY_CHAPTER.set(ch, c.key)
}
const WILDCARD = CATEGORIES.find((c) => (c.chapters ?? []).includes('*'))?.key ?? null
export const gateOfChapter = (folder) => BY_CHAPTER.get(folder) ?? WILDCARD

export const gateOfCategory = (category) =>
  CATEGORIES.find((c) => c.key === category)?.key ?? WILDCARD

export const isCategoryAdmitted = (category) => ADMITTED.has(gateOfCategory(category))

export const categoryOfSurface = (id) => BY_SURFACE.get(id) ?? null
export const categoryOfComponent = (key) => BY_CATEGORY.get(key) ?? 'packages'

export const isSurfaceAdmitted = (id) => ADMITTED.has(categoryOfSurface(id))
export const isComponentAdmitted = (key) => ADMITTED.has(categoryOfComponent(key))
export const isChapterAdmitted = (folder) => ADMITTED.has(gateOfChapter(folder))

export const anyChaptersAdmitted = () =>
  CATEGORIES.some((c) => (c.chapters ?? []).length && ADMITTED.has(c.key))

export const anyComponentsAdmitted = () =>
  CATEGORIES.some((c) => c.categories.length && ADMITTED.has(c.key))

export const HELD = CATEGORIES.filter((c) => !ADMITTED.has(c.key))
