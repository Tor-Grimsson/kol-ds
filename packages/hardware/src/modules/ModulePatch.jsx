import { Button, Dropdown } from '@kolkrabbi/kol-component'

/* THE PATCH MODULE'S FACE, from kol-fxr's `src/monitor/modules/utility/PatchModule.jsx` (`PatchPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.3). The body only: the consumer lays it in its `ModuleFrame` and keeps the patches,
 * the library, the files and the confirm. Its 6px count line is the micro role. */

/**
 * ModulePatch — The body of the Patch module. Two tabs: Preset (the patch picker, Load, Save, Clear and the cable
 * count) and File (Export, Import). Its buttons and picker are KOL's at the panel step, `size="xs"`.
 *
 * @param {'preset'|'file'} tab  the open tab
 * @param {Function} onTabChange  (tab)
 * @param {string}   value        the picked patch
 * @param {Array<{value:string,label:string}>} options  the patches
 * @param {Function} onValueChange  the picker's change
 * @param {string}   count        the cable count line, as it reads
 * @param {{preset:string, file:string, load:string, save:string, clear:string, export:string, import:string}} words  the tab and button words
 * @param {Function} onLoad
 * @param {Function} onSave
 * @param {Function} onClear
 * @param {Function} onExport
 * @param {Function} onImport
 */
export default function ModulePatch({ tab, onTabChange, value, options, onValueChange, count, words = {}, onLoad, onSave, onClear, onExport, onImport }) {
  /* gap 4 (was 6): the KOL buttons are 22px and the 1U plate has 101px; at 6 the cable count ran off the bottom */
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '4px 2px', gap: 4 }}>

      <div style={{ display: 'flex', gap: 8, padding: '0 2px' }}>
        {['preset', 'file'].map((t) => (
          <span
            key={t}
            onClick={() => onTabChange?.(t)}
            className={`kol-hw-label cursor-pointer select-none ${tab === t ? 'text-fg-64' : 'text-fg-32'}`}
            style={{ textTransform: 'uppercase' }}
          >{words[t]}</span>
        ))}
      </div>

      {tab === 'preset' && (
        <>
          {/* line-height 0: the dropdown's root is an inline-block around its trigger, so the wrapper's line strut
            * made it 26 to 27px tall for a 22px trigger */}
          <div style={{ display: 'flex', padding: '0 2px', lineHeight: 0 }}>
            <Dropdown size="xs" tone="outline" value={value} options={options} onChange={onValueChange} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3, padding: '0 2px' }}>
            <div style={{ display: 'flex', gap: 3 }}>
              <Button tone="outline" size="xs" className="flex-1" onClick={onLoad}>{words.load}</Button>
              <Button tone="outline" size="xs" className="flex-1" onClick={onSave}>{words.save}</Button>
            </div>
            <Button tone="outline" size="xs" className="flex-1" onClick={onClear}>{words.clear}</Button>
          </div>
          <span className="kol-hw-micro text-fg-24" style={{ padding: '0 4px' }}>
            {count}
          </span>
        </>
      )}

      {tab === 'file' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3, padding: '0 2px' }}>
          <Button tone="outline" size="xs" className="flex-1" onClick={onExport}>{words.export}</Button>
          <Button tone="outline" size="xs" className="flex-1" onClick={onImport}>{words.import}</Button>
        </div>
      )}
    </div>
  )
}
