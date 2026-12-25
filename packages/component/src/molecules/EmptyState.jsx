import { IconLoader } from '@kolkrabbi/kol-icons'

function PhoneEmpty({ small, icon, iconSize = 90, title, description, className }) {
  const lines = [description ?? []].flat()
  return (
    <div className={`flex flex-col items-center font-[family-name:var(--kol-font-family-sans)] ${small ? 'gap-6' : 'gap-4'} ${className}`} data-mobile-empty-state>
      {icon && <span className="flex h-[61px] w-[90px] items-center justify-center overflow-hidden text-surface-on-primary"><IconLoader name={icon} size={iconSize} /></span>}
      <div className="flex flex-col items-center gap-[6px] whitespace-nowrap">
        <p className={`m-0 font-semibold text-surface-on-primary ${small ? 'text-[13px] leading-[16px]' : 'text-[17px] leading-[21px]'}`}>{title}</p>
        <p className={`m-0 text-center text-[13px] text-oq-64 ${small ? 'leading-[28px]' : 'leading-[26px]'}`}>
          {lines.map((l, i) => <span key={i} className="block">{l}</span>)}
        </p>
      </div>
    </div>
  )
}

/**
 * EmptyState — What a page shows when it is empty. What a page, list or rail shows when it has nothing yet.
 *
 * @param {'phone'|'phone-sm'} [size]  a phone screen's: a large icon with no tile over the title, 17 or 13, and a `description` that may be a list of lines
 * @param {string}    [icon]         one of your icons, drawn on a tile above the title
 * @param {number}    [iconSize=90]  `phone`: the icon's size in its box of 90 by 61; 61 for a square one
 * @param {string}    [eyebrow]      a short line above the title
 * @param {ReactNode} [title]        what is missing
 * @param {ReactNode} [description]  what to do about it
 * @param {ReactNode} [body]         the old name of `description`
 * @param {ReactNode} [children]     the actions, such as one or two Buttons
 * @param {ReactNode} [footer]       a small note at the bottom, such as a link
 * @param {boolean}   [gated=false]  hidden unless the app turns placeholders on
 * @param {string}    [className]    extra classes
 */
export default function EmptyState({ size, iconSize, icon, eyebrow, title, description, body, children, footer, gated = false, className = '' }) {
  const text = description ?? body
  if (size === 'phone' || size === 'phone-sm') return <PhoneEmpty small={size === 'phone-sm'} icon={icon} iconSize={iconSize} title={title} description={text} className={className} />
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
