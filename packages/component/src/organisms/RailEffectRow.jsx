import RailFieldButton from '../atoms/RailFieldButton.jsx'
import FieldPair from '../molecules/FieldPair.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { RailAct } from './RailSections.jsx'

/* taxonomy-ok: organism — an editor right rail's effect row: the effect's button over the field columns, eye and minus */
/**
 * RailEffectRow — One effect in the right rail. one effect in an editor right rail's Effects section, from kol-fxr's `editor/shell/Properties.jsx`
 * `EffectRow` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.17), word for word. A fill row's look with the effect's glyph
 * and name in place of the swatch and hex, then eye and minus; lit while its settings are open. A vector effect has no
 * glyph: its place is kept. On the rail's grid (FieldPair kolbox, `span`): the row over both field columns, eye and minus
 * on the icon columns.
 *
 * `icon` a glyph name (none: an empty 16), `label`, `on` (off: muted, the eye shut), `lit`, `onOpen` (left out: the row
 * is disabled), `onEye` and `onRemove` (both left out: no trailing), `onMenu(event)` a right click's own menu, `rowRef`
 * the row's box (a popover opens beside it).
 */
export default function RailEffectRow({ rowRef, icon, label, on, lit, onOpen, onEye, onRemove, onMenu }) {
  return (
    <div ref={rowRef} data-effect-row={label} onContextMenu={onMenu ? (e) => { e.preventDefault(); onMenu(e) } : undefined}>
      <FieldPair size="xs" span trailing={(onEye || onRemove) && (
        <>
          <RailAct icon={on ? 'eye-on' : 'eye-off'} label={on ? 'Hide effect' : 'Show effect'} onClick={onEye} />
          <RailAct icon="minus" label="Remove effect" onClick={onRemove} />
        </>
      )} first={(
        <RailFieldButton onClick={onOpen} disabled={!onOpen} pressed={lit} muted={!on}
          icon={icon ? <IconGlyph name={icon} className="text-oq-64" /> : <span className="size-4 shrink-0" />}>
          {label}
        </RailFieldButton>
      )} />
    </div>
  )
}
