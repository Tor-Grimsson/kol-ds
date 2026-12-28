const MARKDOWN_VARIANTS = {
  research: { page: 'kol-page', root: 'kol-sheet', proj: 'proj', sheet: true, maxWidth: 980 },
  article: { page: 'kol-page', root: 'kol-prose', maxWidth: 980 },
  docs: { page: 'kol-page', root: '', maxWidth: 760 },
  workshop: { page: 'kol-page', root: '', maxWidth: 760 },
}

export const markdownSet = (name) => (name === 'folio' ? 'docs' : name)

export default MARKDOWN_VARIANTS
