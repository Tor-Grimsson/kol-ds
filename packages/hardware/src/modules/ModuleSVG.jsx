import { Button, Dropdown } from '@kolkrabbi/kol-component'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleCvKnob } from './ModuleGeneratorsParts.jsx'

/* THE SVG MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/SVGModule.jsx` (`SVGPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4), carried as it is. The body only: the consumer lays it in its
 * `ModuleFrame` and keeps the engine, its state and the patch wiring. */

/**
 * ModuleSVG — The body of the SVG module. The library picker with Load and Clr, the scale knob with its CV jack, the colour and pen inputs and the out jack; and the hidden file input Load opens.
 *
 * @param {ElementType} jack  the consumer's wired jack, laid by `LabeledJack`
 * @param {object} words  the face's words: library, scale, clr, pen, out, Load, Clr
 * @param {object} fileRef  the hidden file input, which the consumer clicks on Load
 * @param {Function} onFile  the file input's change
 * @param {string} accept  the file types it takes
 * @param {string} id  the module's id, for the jacks
 * Also: the controls' values and handlers, the inputs' patched flags (`...Conn`) and every jack's
 *   signal ref (`...Ref`), as the panel took them
 */
export default function ModuleSVG({ jack: Jack, words = {}, fileRef, onFile, accept, current, names, onSelect, scale, onScaleChange, id, outputRef, clrRef, penRef, sclRef, onLoad }) {
  return (
    <div style={{ display: 'flex', height: '100%', paddingBlock: 4, paddingInline: 4, gap: 6 }}>
      <input ref={fileRef} type="file" accept={accept} style={{ display: 'none' }} onChange={onFile} />

      {/* Left: scl knob + dropdown + buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, minWidth: 0, height: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* the Patch module's shape (2026-10-02 ruling): KOL `Button size="xs"`, the panel step, beside
            * an outline dropdown — line-height 0 so the dropdown's inline-block root is its trigger's height */}
          <div style={{ display: 'flex', lineHeight: 0 }}>
            <Dropdown size="xs" tone="outline" value={current || words.library} options={names.map((o) => ({ value: o, label: o }))} onChange={onSelect} />
          </div>
          <Button tone="outline" size="xs" onClick={onLoad}>{words.Load}</Button>
          <Button tone="outline" size="xs" onClick={() => onSelect(null)}>{words.Clr}</Button>
        </div>
        <ModuleCvKnob jack={Jack} port="scl" moduleId={id} signalRef={sclRef} value={scale} onChange={onScaleChange} label={words.scale} variant="row-right" direction="horizontal" />
      </div>

      {/* Right: jacks */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
        <LabeledJack jackComponent={Jack} type="in" port="clr" moduleId={id} signalRef={clrRef} label={words.clr} />
        <LabeledJack jackComponent={Jack} type="in" port="pen" moduleId={id} signalRef={penRef} label={words.pen} />
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={outputRef} label={words.out} />
      </div>

    </div>
  )
}
