/**
 * Card: A title and a body on one fill. A title, a description, a body and a footer, together on one fill.
 *
 * @param {ReactNode} [title]        the heading
 * @param {ReactNode} [description]  a line under the heading
 * @param {ReactNode} [action]       a control at the right of the heading; a ghost Button stands with its words on the card's edge
 * @param {ReactNode} [children]     the body
 * @param {ReactNode} [footer]       a row at the bottom, often buttons
 * @param {ReactNode} [media]        a picture, edge to edge: on top, or at the left with `mediaLeft`
 * @param {boolean}   [mediaLeft=false]  the picture stands at the left, as tall as the card and a third of it wide; on top on mobile
 * @param {'md'|'sm'} [size='md']    24 or 16 of space inside
 * @param {string}    [className]    extra classes; the card takes the width it is given
 */
export default function Card({ title, description, action, footer, media, mediaLeft = false, size = 'md', className = '', children, ...props }) {
  const pad = size === 'sm' ? 'gap-4 px-4 py-4' : 'gap-6 px-6 py-6'
  const head = title != null || description != null || action != null
  return (
    <div {...props} className={`flex min-w-0 overflow-hidden ${media != null && mediaLeft ? 'flex-row mobile:flex-col' : 'flex-col'} rounded-[var(--kol-radius-12)] bg-ui-field ${className}`.trim()}>
      {media != null && <div className={`[&>img]:block [&>img]:w-full [&>img]:object-cover ${mediaLeft ? 'w-1/3 shrink-0 mobile:w-full [&>img]:h-full' : ''}`.trim()}>{media}</div>}
      <div className={`flex min-w-0 flex-col ${mediaLeft ? 'flex-1' : ''} ${pad}`}>
        {head && (
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              {title != null && <h3 className="kol-ui-title m-0 text-emphasis">{title}</h3>}
              {description != null && <p className="kol-field-description m-0">{description}</p>}
            </div>
            {action != null && <div className="flex shrink-0 items-center [&>.kol-tone-ghost]:-mr-(--kol-btn-pad)">{action}</div>}
          </div>
        )}
        {children != null && <div className="kol-field-description min-w-0 text-(--kol-fg-strong)">{children}</div>}
        {footer != null && <div className="flex min-w-0 items-center gap-2">{footer}</div>}
      </div>
    </div>
  )
}
