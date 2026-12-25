import Button from '../atoms/Button.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * Alert — A note on the page. A note on the page that asks for attention.
 *
 * @param {ReactNode} [title]           the first line
 * @param {ReactNode} [description]     the words under it
 * @param {string}    [icon='info']     one of your icons; `null` for none
 * @param {boolean}   [danger=false]    the danger tone, for an error or a warning
 * @param {ReactNode} [action]          a control at the right, such as a Button
 * @param {Function}  [onClose]         an x at the right that closes it
 * @param {string}    [className]       extra classes
 */
export default function Alert({ title, description, icon = 'info', danger = false, action, onClose, className = '', ...rest }) {
  return (
    <div role={danger ? 'alert' : 'status'} className={`kol-alert flex w-full items-start gap-3 rounded-[var(--kol-radius-12)] bg-ui-field py-3 pr-3 pl-4 font-(family-name:--kol-font-family-sans) text-[14px]/5 ${className}`.trim()} {...rest}>
      {icon && <IconLoader name={icon} size={16} className={`mt-0.5 shrink-0 ${danger ? 'text-(--ui-error)' : 'text-oq-96'}`} />}
      <div className="flex min-w-0 flex-1 flex-col">
        {title && <p className={`m-0 font-medium ${danger ? 'text-(--ui-error)' : 'text-emphasis'}`}>{title}</p>}
        {description && <div className={`text-pretty ${danger ? 'text-(--ui-error) opacity-80' : 'text-body'}`}>{description}</div>}
      </div>
      {action && <div className="shrink-0 self-center">{action}</div>}
      {onClose && <Button variant="ghost" iconOnly="x" aria-label="Close" onClick={onClose} className="-my-0.5 shrink-0" />}
    </div>
  )
}
