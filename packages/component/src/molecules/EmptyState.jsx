import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * EmptyState — What a page, list or rail shows when it has nothing yet.
 *
 * @param {string}    [icon]         one of your icons, drawn on a tile above the title
 * @param {string}    [eyebrow]      a short line above the title
 * @param {ReactNode} [title]        what is missing
 * @param {ReactNode} [description]  what to do about it
 * @param {ReactNode} [body]         the old name of `description`
 * @param {ReactNode} [children]     the actions, such as one or two Buttons
 * @param {ReactNode} [footer]       a small note at the bottom, such as a link
 * @param {boolean}   [gated=false]  hidden unless the app turns placeholders on
 * @param {string}    [className]    extra classes
 */
export default function EmptyState({ icon, eyebrow, title, description, body, children, footer, gated = false, className = '' }) {
  const text = description ?? body
  return (
    <div className={`kol-empty-state flex flex-col items-center px-6 py-10 text-center font-(family-name:--kol-font-family-sans) text-[14px]/5 ${gated ? 'kol-placeholder' : ''} ${className}`.replace(/\s+/g, ' ').trim()}>
      {icon && <span className="mb-4 flex size-10 items-center justify-center rounded-[var(--kol-radius-8)] bg-ui-field text-oq-96"><IconLoader name={icon} size={20} /></span>}
      {eyebrow && <p className="m-0 mb-1 text-meta">{eyebrow}</p>}
      {title && <p className="m-0 font-medium text-emphasis">{title}</p>}
      {text && <p className="m-0 mt-1 max-w-sm text-pretty text-body">{text}</p>}
      {children && <div className="mt-6 flex flex-wrap items-center justify-center gap-2">{children}</div>}
      {footer && <div className="mt-4 text-meta">{footer}</div>}
    </div>
  )
}
