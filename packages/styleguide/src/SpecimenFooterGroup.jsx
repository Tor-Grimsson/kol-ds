/**
 * SpecimenFooterGroup — A titled group in a sheet's footer. The library master `SpecimenFooterGroup` (Styleguide
 * page, Sheet section): the title in mono 12/16, uppercase, over the `content` slot (a library `Table`, or notes),
 * 12 apart.
 *
 * `notes` (the Specimen fold, 2026-12-04: the old `SpecimenNote`): one labelled line per note, a 320 label cell (mono
 * 12/16, uppercase) and a text cell (mono 10/16 at fg-64) behind an oq-08 rule on its left, drawn before `children`.
 *
 * @param {string}    [title]      default "Parts"
 * @param {boolean}   [showTitle]  default true (Figma `show title`)
 * @param {Array<{label?: string, text: string}>} [notes]  the note lines; a note's label defaults to "NOTE 1"
 * @param {ReactNode} children     the group's content (Figma slot `content`)
 */
export default function SpecimenFooterGroup({ title = 'Parts', showTitle = true, notes = [], children }) {
  return (
    <div className="flex flex-col gap-3">
      {showTitle && <p className="kol-mono-12 m-0 uppercase tracking-[0.5px] text-auto">{title}</p>}
      <div className="flex flex-col gap-3">
        {notes.map(({ label = 'NOTE 1', text }, i) => (
          <div key={`${label}-${i}`} className="flex">
            <div className="flex w-80 shrink-0 py-2">
              <p className="kol-mono-12 m-0 uppercase tracking-[0.5px] text-auto">{label}</p>
            </div>
            <div className="flex min-w-0 flex-1 border-l border-oq-08 px-4 py-2">
              <p className="kol-mono-10 m-0 leading-4 text-fg-64">{text}</p>
            </div>
          </div>
        ))}
        {children}
      </div>
    </div>
  )
}
