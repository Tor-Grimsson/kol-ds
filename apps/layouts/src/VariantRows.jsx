import { ToggleGroup } from '@kolkrabbi/kol-component'

/** A demo page's variant rows, at the top of the page: one ToggleGroup an axis, `children` under them. */
export default function VariantRows({ axes = [], value = {}, onChange, className = '', children }) {
  return (
    <div className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 ${className}`.trim()} data-variant-rows>
      {axes.map((a) => [
        <span key={`${a.key}-l`} className="kol-mono-12 text-body">{a.label}</span>,
        <div key={a.key} className="min-w-0 overflow-x-auto">
          <ToggleGroup ariaLabel={a.label} value={value[a.key]} onChange={(v) => onChange?.(a.key, v)} options={a.options} />
        </div>,
      ])}
      {children != null && <div className="col-span-2 pt-1">{children}</div>}
    </div>
  )
}
