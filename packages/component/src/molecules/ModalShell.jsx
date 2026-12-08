import { forwardRef } from 'react'
import { PanelShell } from '../utilities/Popover.jsx'

/* taxonomy-ok: molecule — the modal family's panel: the surface every modal, dialog and sheet window draws its parts on */

/**
 * ModalShell — The one modal panel with header and footer. The one modal panel (plan-2026-11-08-outstanding W2.1, his Figma issue 52: *"modals not built on one
 * modal"*). The surface, the radius, a header slot, the body and a footer slot — nothing else. The scrim, the portal,
 * the keys and the size stay the caller's (Modal, Dialog, FullscreenOverlay), so every overlay can wear it whatever
 * layer it sits in. Padding and the gap between the parts are the caller's too (`className`): a prompt and a media
 * window do not share them.
 *
 *   <ModalShell header={<ModalHeader … />} footer={<div>…actions</div>} className="gap-4 p-5" style={{ width: 560 }}>
 *     …body
 *   </ModalShell>
 *
 * ONE RADIUS: `--kol-radius-4` (4px) — the radius Modal's prompts and Dialog wore. The generator settings window keeps
 * its 20 (`settings`, no outer border — his mock 143:35343, plan-2026-11-12-one-header W8.1).
 *
 * THE WINDOW (plan-2026-11-29-one-set-fold 1.3): given the shell's own parts — `title`, `leading`, `actions`, `onClose`
 * or `width` — it is `PanelShell`, the one panel shell (its header, a scrolling body, `footer` as a row of buttons), its
 * look the theme's. Was `variant="kolbox"`.
 *
 * @param {'lift'|'bordered'|'settings'} [variant='lift']
 *   `lift` — the overlay panel every KOL overlay wears (`.kol-overlay-panel`: oq-04, no border, the scrim is the edge);
 *   `bordered` — the page surface behind an fg-08 hairline (Modal's prompts); `settings` — the generator settings window (the secondary surface, radius 20, the float shadow, no border).
 *   `kolbox` and `folio` are accepted and do nothing (2026-11-29): the look is the theme's.
 * @param {ReactNode} [header]   drawn first
 * @param {ReactNode} [footer]   drawn last
 * @param {string}    [className] the caller's layout: padding, gap, size
 * @param {Object}    [style]
 * Any other prop (role, aria-*, onMouseDown, data-*) lands on the panel; the ref is the panel.
 */
const VARIANTS = {
  lift: { className: 'kol-overlay-panel rounded-[var(--kol-radius-4)]', style: {} },
  bordered: { className: 'border border-ui-line rounded-[var(--kol-radius-4)]', style: { background: 'var(--kol-surface-primary)', color: 'var(--kol-surface-on-primary)' } },
  settings: { className: 'rounded-[var(--kol-radius-20)] bg-surface-secondary text-scream font-(family-name:--kol-font-family-sans) shadow-[var(--kol-shadow-float)]', style: {} },
}

const ModalShell = forwardRef(function ModalShell(props, ref) {
  if (props.title != null || props.leading || props.actions || props.onClose || props.width != null) {
    const { variant, ...shell } = props // eslint-disable-line no-unused-vars
    return <PanelShell ref={ref} {...shell} />
  }
  const { variant = 'lift', header, footer, className = '', style, children, ...rest } = props
  const look = VARIANTS[variant] ?? VARIANTS.lift
  return (
    <div ref={ref} {...rest} className={`kol-modal flex flex-col ${look.className} ${className}`.trim()} style={{ ...look.style, ...style }}>
      {header}
      {children}
      {footer}
    </div>
  )
})

export default ModalShell
