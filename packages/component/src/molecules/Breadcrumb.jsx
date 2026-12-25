import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from '../atoms/ButtonBase.jsx'
import { Menu } from './Menu.jsx'

/**
 * Breadcrumb — The path to the page you are on. One crumb per step.
 *
 * @param {Array}          items                     `{ label, onPress }` or a string for each, the first one first; a crumb with `onPress` is a button, the last is the page
 * @param {'sm'|'md'|'lg'} [size='sm']                `md` 14 high text for a page, `lg` for the path in an app's top bar
 * @param {boolean}        [chevron=false]           a chevron between the crumbs in place of the slash
 * @param {number}         [max]                     the most crumbs shown; the ones in the middle fold into a … that opens a menu of them
 * @param {string}         [aria-label='Breadcrumb']  the name of the path
 * @param {string}         [className]               extra classes
 */
export default function Breadcrumb({ items = [], size = 'sm', chevron = false, max, className = '', 'aria-label': ariaLabel = 'Breadcrumb' }) {
  const crumbs = items.map((raw) => (typeof raw === 'string' ? { label: raw } : raw))
  const folded = max != null && crumbs.length > max ? crumbs.slice(1, crumbs.length - Math.max(max - 1, 1)) : []
  const shown = folded.length ? [crumbs[0], { fold: folded }, ...crumbs.slice(1 + folded.length)] : crumbs
  const glyph = size === 'md' ? 14 : 12
  const between = chevron
    ? <IconLoader name="chevron-right" size={glyph} aria-hidden="true" className="kol-breadcrumb-chevron shrink-0" />
    : <span aria-hidden="true" className="kol-breadcrumb-slash shrink-0">/</span>
  const step = 'kol-breadcrumb-step min-w-0 truncate bg-transparent border-0 p-0 font-[inherit] text-[length:inherit]'
  return (
    <nav aria-label={ariaLabel} className={`kol-breadcrumb${size === 'lg' ? ' kol-breadcrumb--lg' : size === 'md' ? ' kol-breadcrumb--md' : ''} flex min-w-0 items-center ${className}`.trim()}>
      {shown.map((it, i) => {
        const last = i === shown.length - 1
        const role = `${i === 0 ? ' kol-breadcrumb-root' : ''}${last ? ' kol-breadcrumb-page' : ''}`
        return (
          <span key={i} className={`kol-breadcrumb-crumb inline-flex min-w-0 items-center${last ? ' shrink-0 max-w-full' : ''}`}>
            {it.fold
              ? <Menu aria-label="The folded crumbs" placement="bottom-start" groups={[it.fold]} onSelect={(row) => row.onPress?.()}
                  trigger={({ props }) => <ButtonBase {...props} aria-label="Show the folded crumbs" className={`${step} inline-flex items-center`}><IconLoader name="more-horizontal" size={glyph + 2} /></ButtonBase>} />
              : it.onPress && !last
                ? <ButtonBase onClick={it.onPress} className={`${step}${role}`}>{it.label}</ButtonBase>
                : <span aria-current={last ? 'page' : undefined} className={`min-w-0 truncate${role}`}>{it.label}</span>}
            {!last && between}
          </span>
        )
      })}
    </nav>
  )
}
