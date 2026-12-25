/**
 * FieldGroup — Fields stacked in a form. Fields stacked with 16 between them; sets inside it stand 24 apart.
 *
 * @param {ReactNode} children     LabeledControls, FieldSets, FieldSeparators
 * @param {string}    [className]  extra classes
 */
export function FieldGroup({ children, className = '' }) {
  return <div className={`kol-field-group flex flex-col gap-4 [&>fieldset+*:not([role=separator])]:mt-2 [&>*:not([role=separator])+fieldset]:mt-2 ${className}`.trim()}>{children}</div>
}

/**
 * FieldSet — Fields that belong together under one FieldLegend.
 *
 * @param {ReactNode} children     a FieldLegend, then LabeledControls or a FieldGroup
 * @param {string}    [className]  extra classes
 */
export function FieldSet({ children, className = '' }) {
  return <fieldset className={`m-0 flex min-w-0 flex-col gap-4 border-0 p-0 ${className}`.trim()}>{children}</fieldset>
}

/**
 * FieldLegend — The name of a FieldSet.
 *
 * @param {ReactNode} children     the name
 * @param {string}    [className]  extra classes
 */
export function FieldLegend({ children, className = '' }) {
  return <legend className={`kol-field-label float-left select-none m-0 w-full p-0 [&+*]:clear-both ${className}`.trim()}>{children}</legend>
}

/**
 * FieldSeparator — A line between fields. With words on it if given.
 *
 * @param {ReactNode} [children]   words on the line
 * @param {string}    [className]  extra classes
 */
export function FieldSeparator({ children, className = '' }) {
  if (children == null) return <div role="separator" className={`h-px w-full bg-ui-line ${className}`.trim()} />
  return (
    <div role="separator" className={`flex items-center gap-2 text-sm text-meta ${className}`.trim()}>
      <span className="h-px flex-1 bg-ui-line" />{children}<span className="h-px flex-1 bg-ui-line" />
    </div>
  )
}
