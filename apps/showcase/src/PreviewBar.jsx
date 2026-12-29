import { MenuDropdown, TabsRow } from '@kolkrabbi/kol-component'

const TABS_MAX = 4

/** Each choice at the value picked for it, or at its default. */
export const pickedOf = (choices, picked) => Object.fromEntries(choices.map((c) => [c.name, picked[c.name] ?? c.default]))

/** The code shown under a preview, with the picked values as its defaults. */
export const codeAt = (code, picked) => Object.entries(picked).reduce((text, [name, value]) => text.replace(new RegExp(`(export default function \\w+\\(\\{[^}]*\\b${name} = )'[^']*'`), (_, head) => `${head}'${value}'`), code)

/** The bar over a preview: what the preview can be switched between, and at the right what the page adds to it.
 *  Up to four options are text tabs, more are a dropdown. */
export default function PreviewBar({ choices = [], picked = {}, onPick, children }) {
  if (!choices.length && !children) return null
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 flex-wrap items-center gap-4">
        {choices.map(({ name, label, options }) => (options.length > TABS_MAX
          ? <MenuDropdown key={name} size="md" className="w-48" ariaLabel={label} options={options} value={picked[name]} onChange={(value) => onPick(name, value)} />
          : <TabsRow key={name} variant="text" size="md" className="gap-4" ariaLabel={label} tabs={options} value={picked[name]} onChange={(value) => onPick(name, value)} />))}
      </div>
      {children && <div className="ml-auto flex items-center gap-2">{children}</div>}
    </div>
  )
}
