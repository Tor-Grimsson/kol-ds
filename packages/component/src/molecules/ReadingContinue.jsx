import Button from '../atoms/Button.jsx'
import ProgressBar from '../atoms/ProgressBar.jsx'

/* taxonomy-ok: molecule — the cover, the title block and a ProgressBar over Button, one card */

/**
 * ReadingContinue — A book you are partway through, and the way back in. apps/folio's continue card (the shelf's "Pick up
 * where you left off" row and the /mockups library's), one KOL part since plan-2026-12-06-folio-home W1.1, where folio
 * drew it twice. A row on the reader's surface under a hairline, 20 in: the `media` (the consumer's cover), 24 off it a
 * column 8 apart: the `eyebrow` in the reader's label type with `end` at its right, the `title` in the reader's book type,
 * the `meta`, the progress line (`progressLabel` left, the share right in the accent) over the ProgressBar, then the
 * resume Button with its arrow and the `note` at the right. Each part renders only when given. The look is kol-theme
 * `.kol-reading-continue`.
 *
 * @param {ReactNode} [media]          the cover, sized and linked by the consumer
 * @param {ReactNode} [eyebrow]        `Chapter two`, the book's shelf
 * @param {ReactNode} [end]            beside the eyebrow, at its right
 * @param {ReactNode} title
 * @param {ReactNode} [meta]           `Chapter 2 of 9`, the author
 * @param {number}    [progress]       0–100; unset, no progress line
 * @param {ReactNode} [progressLabel]  left of the share: `42% read`, `Page 20 of 112`
 * @param {ReactNode} [progressText]   the share; default `42%`
 * @param {Function}  [onResume]       · {string} [resumeLabel] default `Resume reading`
 * @param {ReactNode} [note]           at the foot's right: `Last read yesterday`
 * @param {string}    [className]
 */
export default function ReadingContinue({ media, eyebrow, end, title, meta, progress, progressLabel, progressText, onResume, resumeLabel = 'Resume reading', note, className = '' }) {
  return (
    <div className={`kol-reading-continue flex min-w-0 items-center gap-6 border-t p-5 ${className}`.trim()}>
      {media}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {(eyebrow != null || end != null) && (
          <div className="flex items-start justify-between gap-4 whitespace-nowrap">
            <span className="kol-ui-section kol-reading-continue-muted truncate">{eyebrow}</span>
            {end}
          </div>
        )}
        <span className="kol-reader-book truncate">{title}</span>
        {meta != null && <span className="kol-ui-help kol-reading-continue-muted">{meta}</span>}
        {progress != null && <>
          <div className="kol-ui-help flex justify-between">
            <span className="kol-reading-continue-muted">{progressLabel}</span>
            <span className="kol-reading-continue-share font-bold">{progressText ?? `${Math.round(progress)}%`}</span>
          </div>
          <ProgressBar value={progress} ariaLabel="Progress" />
        </>}
        {(onResume || note != null) && (
          <div className="flex items-center justify-between gap-4 whitespace-nowrap">
            {onResume ? <Button glyph="→" onClick={onResume}>{resumeLabel}</Button> : <span />}
            {note != null && <span className="kol-ui-meta kol-reading-continue-muted">{note}</span>}
          </div>
        )}
      </div>
    </div>
  )
}
