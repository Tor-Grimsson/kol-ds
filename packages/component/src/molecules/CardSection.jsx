import Text from '../atoms/Text.jsx'

/**
 * CardSection: A home page section in a box. A title, a control at its right and what the section holds.
 *
 * It stands on the page's second ground behind a line, beside others in a grid. `Card` is a single thing on a fill, with a
 * description, a picture and a footer. Lifted from chess's Home (plan-2026-12-26-chess-phone-and-parts 4.2).
 *
 * @param {ReactNode} [title]      the section's heading
 * @param {ReactNode} [action]     a control or a count at the right of the heading
 * @param {ReactNode} children     what the section holds, 16 apart
 * @param {string}    [className]  where it stands in the page's grid
 */
export default function CardSection({ title, action, children, className = '', ...rest }) {
  return (
    <section {...rest} className={`flex flex-col gap-4 rounded-[var(--kol-radius-8)] border border-ui-line bg-surface-secondary p-5 ${className}`.trim()}>
      {(title || action) && (
        <header className="flex items-center justify-between gap-3">
          {title && <Text as="h2" variant="title" ink="emphasis">{title}</Text>}
          {action}
        </header>
      )}
      {children}
    </section>
  )
}
