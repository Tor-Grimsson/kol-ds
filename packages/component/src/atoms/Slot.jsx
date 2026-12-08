/**
 * Slot — A named spot that holds anything. His idea (plan-2026-12-06-media-window-fold 2.1, P3): *"a multi purpose slot
 * component atom for these kind of things? where we dont want to commit to a compoonet but we need things to sit in a
 * designated location"*. A count line, a status line, a shell's title: the string sits in its place without a component of
 * its own, and Figma's `Slot` master stands for it.
 *
 * `bar` is the window's bar (plan-2026-12-06-media-one-build 1.1): the header's height (`--kol-slot-bar-h`: 48, kolbox 40), 16 in at the left, 8 at the right, its
 * children in a row 8 apart. The Media window's header line, breadcrumb row and foot are bars, so they align by
 * construction; the line between two bars is the caller's (`border-b`).
 *
 * @param {string}  name       the spot's name, on `data-slot` (`count`, `crumbs`, `foot`)
 * @param {boolean} bar        the window's bar (default false: the spot draws nothing of its own)
 * @param {string}  as         the element (default `div`; `span` inside a line of text)
 * @param {string}  className  the spot's type role and ink, and any line
 */
const BAR = 'flex h-[var(--kol-slot-bar-h,48px)] shrink-0 items-center gap-2 pl-4 pr-2'

export default function Slot({ name, bar = false, as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag data-slot={name} className={`${bar ? BAR : ''} ${className}`.trim() || undefined} {...rest}>
      {children}
    </Tag>
  )
}
