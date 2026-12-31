import { useMemo, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import AssetGrid from '../molecules/AssetGrid.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'

/**
 * LineSwellSettings: A Line Swell form's settings. a Line Swell form's settings (from kol-fxr's `shell/lineSwell/LineSwellSettings.jsx`,
 * plan-2026-12-08-ds-owns-the-ui 3.2): the head section (its `label`, and Preset: a button naming the preset the values
 * match, else "none", opening the presets as pictures two across beside the rail), then the form's controls (`children`,
 * the host's spec panel).
 *
 *   form              the form's id (the `data-line-swell-settings` marker)
 *   label             the head section's title
 *   presets           `[{ id, label, values }]`; values, the form's values (the preset they equal is lit)
 *   picture(preset)   the preset's drawing; onValues(values), a preset picked
 */
const LABEL_W = 88
const same = (a, b) => Object.keys(a).every((k) => a[k] === b[k])

function useBeside() {
  const ref = useRef(null)
  const anchor = useMemo(() => ({
    getBoundingClientRect() {
      const row = ref.current?.getBoundingClientRect()
      const rail = ref.current?.closest('[data-kolbox-popover], [data-rail]')?.getBoundingClientRect()
      return { left: rail?.left ?? 0, right: rail?.left ?? 0, top: row?.top ?? 0, bottom: row?.top ?? 0 }
    },
    contains: (t) => !!ref.current?.contains(t),
  }), [])
  return [ref, anchor]
}

export default function LineSwellSettings({ form, label, presets = [], values = {}, picture, onValues, children }) {
  const [presetRef, presetAnchor] = useBeside()
  const [picking, setPicking] = useState(false)
  const current = presets.find((p) => same(p.values, values))
  return (
    <div className="contents" data-line-swell-settings={form}>
      {(label || presets.length > 0) && (<LabeledControlSection variant="editor" label={label}>
        {presets.length > 0 && (
          <div ref={presetRef}>
            <LabeledControl horizontal labelWidth={LABEL_W} label="Preset" data-tweak="preset">
              <Button className="min-w-0 flex-1" aria-haspopup="dialog" aria-expanded={picking} onClick={() => setPicking((o) => !o)}>
                <span className="truncate">{current ? current.label : 'none'}</span>
              </Button>
            </LabeledControl>
          </div>
        )}
        {presets.length > 0 && (
          <PopoverPanel anchor={presetAnchor} open={picking} onClose={() => setPicking(false)} title="Preset" aria-label="Preset" className="max-h-120">
            <AssetGrid cols={2} aspect="3/2" nameWrap className="px-4 pb-4" data-line-swell-presets value={current?.id}
              tiles={presets.map((p) => ({ id: p.id, label: p.label, preview: picture?.(p), 'data-preset': p.id }))}
              onPick={(t) => { onValues?.(presets.find((p) => p.id === t.id).values); setPicking(false) }} />
          </PopoverPanel>
        )}
      </LabeledControlSection>)}
      {children}
    </div>
  )
}
