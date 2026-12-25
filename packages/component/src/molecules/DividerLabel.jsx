/**
 * DividerLabel — A label, then a line beside it. A label, then a line to the end of the row.
 *
 * @param {ReactNode} children     the label
 * @param {string}    [className]  extra classes
 */
export default function DividerLabel({ children, className = '' }) {
  return (
    <div className={`kol-divider-label flex items-center gap-2 ${className}`.trim()}>
      <span className="kol-divider-label-text">{children}</span>
      <span className="kol-divider-label-rule h-px flex-1" />
    </div>
  )
}
