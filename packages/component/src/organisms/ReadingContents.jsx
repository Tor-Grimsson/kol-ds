import ProgressBar from '../atoms/ProgressBar.jsx'
import TocRow from '../molecules/TocRow.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'

/* taxonomy-ok: organism — the reader's contents, a module's body: book head, LabeledControlSection of TocRows, progress */

/**
 * ReadingContents — A book's contents with the reader's progress. The book's contents, where the reader is in them, and how far through. `The Waves · 9 interludes ·
 * 01 First interlude … · Through the book 42%` (float-everything W11 row 149, 2026-11-04 — style-float--kol-ds-ui W2.9
 * `Contents panel`). It is BODY CONTENT (plan-2026-11-12-float-rails-figma W4.1): no sheet, no header, no margins of its
 * own. It goes in a `RailFloat`'s body, the module carrying the title (`Contents`), the fold and the status line in its
 * footer:
 *
 *   <RailFloat title="Contents" collapsibleV footer={<span className="kol-app-label text-fg-64">Reading position saved</span>}>
 *     <ReadingContents book="The Waves" author="Virginia Woolf" count="9 interludes" chapters={chapters} … />
 *   </RailFloat>
 *
 * A column, 24 between its parts: `book` (the title in `kol-app-section` over the author in `kol-app-hint` fg-64,
 * 4 apart), the chapters as a float `LabeledControlSection` (the count in `kol-app-ruler` over one 36 `TocRow` per
 * chapter, 12 under the count, 4 between rows; `current` lifted fg-16), then `progress` (`Through the book` and the
 * share in mono over the float ProgressBar, 12 apart). Each part renders only when given.
 *
 * Folio's parts, optional (plan-2026-11-29-one-set-fold W3; Folio batch E, its own build until then): `eyebrow` over the
 * book, `title` (the list's head, the `count` at its right), a chapter's `sections` under the current one (anchors, in
 * past the number), a document's `headings` when there are no `chapters`, `empty` when there are neither, `progressText`
 * for the share's figure (`3 / 9`), and `linkComponent` (a router's Link for a chapter's `href`).
 *
 * @param {ReactNode} [eyebrow]     · {ReactNode} [book] · {ReactNode} [author] · {ReactNode} [title] · {ReactNode} [count] `9 interludes`
 * @param {Array}     chapters      `[{ id, label, href? }]`
 * @param {string}    [current]     the id the reader is in
 * @param {Function}  [onSelect]    `(id) => void`
 * @param {Array}     [sections]    the current chapter's headings `[{ id, label }]`, drawn under it
 * @param {Array}     [headings]    a document's headings `[{ id, label }]`, drawn when there are no chapters
 * @param {ReactNode} [empty]       the line when there are neither
 * @param {ElementType} [linkComponent]  a router's Link for a chapter's `href`; default `a`
 * @param {number}    [progress]    0–100; unset, no progress line
 * @param {string}    [progressLabel]  default `Through the book`
 * @param {ReactNode} [progressText]   the figure; default the share, `42%`
 * @param {string}    [className]
 * @param {'folio'}   [variant]     the old theme word, accepted and does nothing (W3, on the retirement ledger); Folio's own
 *                                  build went to _tmp/2026-11-29-one-set-fold/
 */
export default function ReadingContents({ eyebrow, book, author, title, count, chapters = [], current, onSelect, sections = [], headings = [], empty, linkComponent, progress, progressLabel = 'Through the book', progressText, className = '' }) {
  const ruler = (text) => <span className="kol-app-ruler uppercase text-fg-64">{text}</span>
  return (
    <div data-reading-contents="" className={`flex flex-col gap-6 ${className}`.trim()}>
      {(eyebrow || book || author) && (
        <div className="flex flex-col gap-1">
          {eyebrow && <span className="kol-app-hint text-fg-64">{eyebrow}</span>}
          {book && <span className="kol-app-section text-fg-emphasis">{book}</span>}
          {author && <span className="kol-app-hint text-fg-64">{author}</span>}
        </div>
      )}
      {(title || count || chapters.length > 0 || headings.length > 0 || empty) && (
        <LabeledControlSection as="nav" aria-label="Contents" rowGap={1}
          label={title ? ruler(title) : count && ruler(count)} end={title && count ? ruler(count) : undefined}>
          {chapters.length > 0 ? chapters.flatMap((c, i) => [
            <TocRow key={c.id} number={i + 1} label={c.label} href={c.href} linkComponent={linkComponent} current={c.id === current} onClick={onSelect ? () => onSelect(c.id) : undefined} className="h-9" />,
            ...(c.id === current ? sections.map((h) => <TocRow key={`${c.id}#${h.id}`} label={h.label} href={`#${h.id}`} className="pl-11" />) : []),
          ]) : headings.length > 0 ? headings.map((h, i) => (
            <TocRow key={h.id} number={i + 1} label={h.label} href={`#${h.id}`} />
          )) : empty && <span className="kol-app-hint px-3 text-fg-64">{empty}</span>}
        </LabeledControlSection>
      )}
      {progress != null && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="kol-app-hint text-fg-64">{progressLabel}</span>
            <span className="kol-app-timecode tabular-nums text-fg-emphasis">{progressText ?? `${Math.round(progress)}%`}</span>
          </div>
          <ProgressBar value={progress} ariaLabel={progressLabel} />
        </div>
      )}
    </div>
  )
}
