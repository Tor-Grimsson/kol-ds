import { ReaderPage } from '@kolkrabbi/kol-shell'

/* a docs page from parts: the reading column and On this page (the left rail is DocsRail's own page) */
const TOC = [{ id: 'reader-preview-one', label: 'What a page holds' }, { id: 'reader-preview-two', label: 'Keys' }]

export default function ReaderPagePreview() {
  return (
    <div className="h-[420px] w-full overflow-hidden">
      <ReaderPage variant="docs" eyebrow="Docs" title="Install" lede="Add the packages and import the theme" toc={TOC} next={{ label: 'Next', href: '#first-page', title: 'Your first page' }}>
        <h2 id="reader-preview-one">What a page holds</h2>
        <p>A left rail to move between pages, a reading column, and a right rail for the page in view.</p>
        <h2 id="reader-preview-two">Keys</h2>
        <p>Press / to filter the left rail.</p>
      </ReaderPage>
    </div>
  )
}
