import Button from '../atoms/Button.jsx'

const CELL = { xs: 'min-w-6', sm: 'min-w-7', 28: 'min-w-7', md: 'min-w-8', lg: 'min-w-10' }

const pagesOf = (page, count, siblings) => {
  const from = Math.max(2, page - siblings)
  const to = Math.min(count - 1, page + siblings)
  const out = [1]
  if (from > 2) out.push('gap-start')
  for (let n = from; n <= to; n++) out.push(n)
  if (to < count - 1) out.push('gap-end')
  if (count > 1) out.push(count)
  return out
}

/**
 * Pagination — Buttons that move through pages, with the page you are on lit.
 *
 * @param {number}                  page              the page you are on, counted from 1
 * @param {number}                  count             how many pages there are
 * @param {Function}                onChange          `(page) => void`
 * @param {number}                  [siblings=1]      how many numbers show on each side of the page you are on
 * @param {boolean}                 [labels=true]     Previous and Next in words; without, the arrows alone
 * @param {boolean}                 [numbers=true]    the page numbers between Previous and Next
 * @param {'xs'|'sm'|'md'|'lg'}     [size='xs']       24, 28, 32 or 40 high
 * @param {string}                  [ariaLabel='Pages']  the name of the list
 * @param {string}                  [className]       extra classes
 */
export default function Pagination({ page = 1, count = 1, onChange, siblings = 1, labels = true, numbers = true, size = 'xs', ariaLabel = 'Pages', className = '' }) {
  const go = (n) => () => onChange?.(Math.min(count, Math.max(1, n)))
  const arrow = (dir) => {
    const prev = dir === 'prev'
    const name = prev ? 'Previous' : 'Next'
    const off = prev ? page <= 1 : page >= count
    const icon = prev ? 'chevron-left' : 'chevron-right'
    return labels
      ? <Button variant="ghost" size={size} narrow {...(prev ? { iconLeft: icon } : { iconRight: icon })} disabled={off} onClick={go(prev ? page - 1 : page + 1)}>{name}</Button>
      : <Button variant="ghost" size={size} iconOnly={icon} aria-label={name} disabled={off} onClick={go(prev ? page - 1 : page + 1)} />
  }
  return (
    <nav aria-label={ariaLabel} className={`flex items-center justify-center ${className}`.trim()}>
      <ul className="m-0 flex list-none items-center gap-1 p-0">
        <li>{arrow('prev')}</li>
        {numbers && pagesOf(page, count, siblings).map((n) => (
          <li key={n}>
            {typeof n === 'number'
              ? <Button variant="ghost" size={size} selected={n === page} aria-current={n === page ? 'page' : undefined} className={`${CELL[size] ?? CELL.xs} justify-center tabular-nums`} onClick={go(n)}>{n}</Button>
              : <span aria-hidden="true" className={`flex ${CELL[size] ?? CELL.xs} items-center justify-center text-(--kol-ui-icon)`}>…</span>}
          </li>
        ))}
        <li>{arrow('next')}</li>
      </ul>
    </nav>
  )
}
