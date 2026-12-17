const MARKDOWN_VARIANTS = {
  research: { page: 'kol-page', root: 'kol-sheet', proj: 'proj', sheet: true, maxWidth: 980 },
  article: { page: 'kol-page', root: 'kol-prose', maxWidth: 980 },
  docs: { page: 'kol-page', root: '', maxWidth: 760 },
  workshop: { page: 'kol-page', root: '', maxWidth: 760 },
  site: { page: 'bg-[color:var(--kol-shell-page-wash,var(--kol-fg-02))]', root: 'kol-prose mt-12', chapters: { label: 'Overview', title: 'Chapters' } },
}

export const markdownSet = (name) => (name === 'folio' ? 'docs' : name)

export default MARKDOWN_VARIANTS
