import Button from '../atoms/Button.jsx'
import ToggleSwitch from '../atoms/ToggleSwitch.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import { ModalDialog } from '../molecules/Modal.jsx'

/**
 * ModalRollScopes — What Randomize all rolls. what Randomize all rolls (from kol-fxr's `labs/ModalRollScopes.jsx` and its second copy
 * `params/RollScopesDialog.jsx`, one part, plan-2026-12-08-ds-owns-the-ui 3.2): a centred window 420 wide titled
 * "Randomize all rolls", one switch per scope and one for Effects, the note, Done.
 *
 *   open, onClose
 *   scopes            `[{ id, label, on }]`; onScope(id, on)
 *   effects           whether Randomize all rolls the effects; onEffects(on)
 *   size              the Done button's size (the theme's when unset)
 */
export default function ModalRollScopes({ open, onClose, scopes = [], onScope, effects = false, onEffects, size }) {
  if (!open) return null
  return (
    <ModalDialog open onClose={onClose} title="Randomize all rolls" width="420px">
      <div className="flex flex-col gap-2 px-4 pb-3" data-roll-scopes-window>
        {scopes.map((s) => (
          <LabeledControl horizontal key={s.id} label={s.label} labelWidth={160}>
            <span className="flex flex-1 justify-end"><ToggleSwitch variant="bare" aria-label={s.label} checked={!!s.on} onChange={(v) => onScope?.(s.id, v)} /></span>
          </LabeledControl>
        ))}
        <LabeledControl horizontal label="Effects" labelWidth={160}>
          <span className="flex flex-1 justify-end"><ToggleSwitch variant="bare" aria-label="Effects" checked={!!effects} onChange={(v) => onEffects?.(!!v)} /></span>
        </LabeledControl>
        <p className="kol-ui-help text-oq-64">A scope switched off still rolls from its own button.</p>
      </div>
      <div className="flex px-4 pb-4">
        <Button tone="accent" size={size} className="w-full" onClick={onClose}>Done</Button>
      </div>
    </ModalDialog>
  )
}
