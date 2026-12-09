import { Input, Button, Divider, MenuItem, MenuDropdownItem } from '@kolkrabbi/kol-component'
import LabeledJack from '../indicators/LabeledJack.jsx'

/* THE OSCILLOSCOPE MODULE'S FACE (Scope+), from kol-fxr's `src/monitor/modules/display/OscilloscopeModule.jsx`
 * (`OscPanel`, `NumField`, `RefDropdown`, `IconAction`; kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only:
 * the consumer lays it in its `ModuleFrame`, compiles the expression, draws the screen through `canvasRef` and hands in
 * the examples and the reference. */

/* KOL's `Input` at the panel step; the numeric filter and the up and down nudge (shift for 10) are the field's */
function NumField({ label, value, onChange }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      {label ? <span className="kol-hw-label text-fg-48" style={{ textTransform: 'uppercase', lineHeight: 1 }}>{label}</span> : null}
      <Input
        size="xs"
        chars={4}
        inputMode="numeric"
        inputClassName="text-right"
        value={value}
        onChange={(e) => {
          const v = e.target.value
          if (v === '' || v === '-' || !isNaN(Number(v))) {
            onChange(v === '' || v === '-' ? v : Number(v))
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault()
            const step = e.shiftKey ? 10 : 1
            const dir = e.key === 'ArrowUp' ? 1 : -1
            onChange((Number(value) || 0) + step * dir)
          }
        }}
      />
    </span>
  )
}

/* KOL's `MenuItem` at the xs step: portal, flip, Escape and click-outside are the menu's; the groups are handed in */
function RefDropdown({ label, groups, onSelect }) {
  return (
    <MenuItem label={label} size="xs" caret={false} buttonClassName="uppercase" panelStyle={{ maxHeight: 320, overflowY: 'auto' }}>
      {groups.map(({ group, items }) => (
        <div key={group}>
          <div className="kol-hw-label text-fg-40" style={{ padding: '4px 8px 2px', textTransform: 'uppercase', letterSpacing: 'var(--kol-hw-title-ls)' }}>{group}</div>
          {items.map(([expr, desc], i) => (
            <MenuDropdownItem key={`${group}-${i}`} size="xs" disabled={expr == null} onClick={() => onSelect(expr)} shortcut={<span className="text-fg-40">{desc}</span>}>
              {expr ?? '—'}
            </MenuDropdownItem>
          ))}
        </div>
      ))}
    </MenuItem>
  )
}

function IconAction({ label, onClick }) {
  return <Button variant="nav" size="xs" className="uppercase" onClick={onClick}>{label}</Button>
}

/**
 * ModuleOscilloscope — The body of the Oscilloscope (Scope+) module. The expression field with its Ex and Ref menus,
 * the screen, Fit, polarity and Reset, the Min, Max, Sec and Ofs fields, then the A, B and reset inputs and the
 * output.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {object}   canvasRef   the screen; the consumer draws it
 * @param {string}   expr, {Function} onExprChange   on commit, and on a menu pick
 * @param {Array<[string, string]>} examples   the Ex menu: expression and what it does
 * @param {Array<{group:string, items:Array<[string|null, string]>}>} groups   the Ref menu; a null expression is a tip
 * @param {number|string} vmin, vmax, sec, ofs   with `onVminChange` and so on
 * @param {Function} onFit, onReset, onPolarity
 * @param {string}   polarityLabel   the polarity key's word
 * @param {boolean}  aConn, bConn, clkConn   which inputs are patched (`clk*` is the reset jack)
 * @param {{current:*}} aRef, bRef, clkRef, outRef   the jacks' signals
 */
export default function ModuleOscilloscope({
  jack, id, canvasRef, expr, onExprChange, examples, groups,
  vmin, vmax, sec, ofs, onVminChange, onVmaxChange, onSecChange, onOfsChange,
  onFit, onReset, onPolarity, polarityLabel,
  aConn, aRef, bConn, bRef, clkConn, clkRef, outRef,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '4px', gap: 0 }}>

      {/* 1. Text input + reference dropdowns */}
      <div style={{ paddingBottom: 8, flexShrink: 0, display: 'flex', gap: 4, alignItems: 'center' }}>
        <Input size="xs" variant="outline" className="flex-1" value={expr} onCommit={onExprChange} placeholder="empty = passthrough input A" />
        <RefDropdown label="Ex" groups={[{ group: 'Examples', items: examples }]} onSelect={onExprChange} />
        <RefDropdown label="Ref" groups={groups} onSelect={onExprChange} />
      </div>

      {/* 2. Canvas — flex-1 */}
      <div className="border border-fg-08" style={{ flex: 1, minHeight: 80, background: 'var(--kol-ctl-hw-well)', borderRadius: 2, position: 'relative', overflow: 'hidden' }}>
        <canvas ref={canvasRef} width={400} height={160} style={{ width: '100%', height: '100%' }} />
      </div>

      {/* 3. Fit / polarity / Reset row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 16, paddingTop: 2 }}>
        <IconAction label="Fit" onClick={onFit} />
        <IconAction label={polarityLabel} onClick={onPolarity} />
        <IconAction label="Reset" onClick={onReset} />
      </div>

      <Divider className="py-2" />

      {/* 4. Min / Max / Sec / Ofs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 24 }}>
        <NumField label="Min" value={vmin} onChange={onVminChange} />
        <NumField label="Max" value={vmax} onChange={onVmaxChange} />
        <NumField label="Sec" value={sec} onChange={onSecChange} />
        <NumField label="Ofs" value={ofs} onChange={onOfsChange} />
      </div>

      {/* 8. Jacks */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <LabeledJack jackComponent={jack} type="in" port="a" moduleId={id} active={aConn} signalRef={aRef} label="a" />
          <LabeledJack jackComponent={jack} type="in" port="b" moduleId={id} active={bConn} signalRef={bRef} label="b" />
          <LabeledJack jackComponent={jack} type="in" port="rst" moduleId={id} active={clkConn} signalRef={clkRef} label="rst" />
        </div>
        <LabeledJack jackComponent={jack} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>

    </div>
  )
}
