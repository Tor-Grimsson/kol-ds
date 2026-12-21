import { Button, MenuDropdown } from '@kolkrabbi/kol-component'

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
          <div style={{ display: 'flex', padding: '0 2px', lineHeight: 0 }}>
            <MenuDropdown size="xs" tone="outline" value={value} options={options} onChange={onValueChange} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3, padding: '0 2px' }}>
            <div style={{ display: 'flex', gap: 3 }}>
              <Button variant="outline" size="xs" className="min-w-0 flex-1 px-1" onClick={onLoad}>{words.load}</Button>
              <Button variant="outline" size="xs" className="min-w-0 flex-1 px-1" onClick={onSave}>{words.save}</Button>
            </div>
            <Button variant="outline" size="xs" className="flex-1" onClick={onClear}>{words.clear}</Button>
          </div>
          <span className="kol-hw-micro text-fg-24" style={{ padding: '0 4px' }}>
            {count}
          </span>
        </>
      )}

      {tab === 'file' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3, padding: '0 2px' }}>
          <Button variant="outline" size="xs" className="flex-1" onClick={onExport}>{words.export}</Button>
          <Button variant="outline" size="xs" className="flex-1" onClick={onImport}>{words.import}</Button>
        </div>
      )}
    </div>
  )
}
