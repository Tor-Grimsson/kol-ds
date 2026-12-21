import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ToggleGroup from '../molecules/ToggleGroup.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import DividerLabel from '../molecules/DividerLabel.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import ControlGroup from '../molecules/ControlGroup.jsx'
import ControlSlider from '../molecules/ControlSlider.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { PopoverPanel, Tooltip } from '../utilities/Popover.jsx'

/* taxonomy-ok: organism — composes PopoverPanel, TabsRow, LabeledControl, ButtonGroup, ControlSlider, MenuDropdown and ColorInputRow */
/**
 * PopoverTypeSettings — A text layer's type settings. a text layer's Type settings beside a rail, from kol-fxr's
 * `editor/shell/properties/Typography.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.12): the type settings. Three
 * tabs, Basics, Details and Variable, each under a preview of the layer's text; on Basics and Details each setting's
 * name beside it, on Variable over its slider. Basics' Decoration more opens the Underline view in its place, its back
 * arrow returns. A row whose feature the layer's font does not carry is dimmed and does nothing. It holds no text: every
 * change is the host's (kol-fxr writes its layer).
 *
 * @param {Object}   layer  the text layer's settings, read by key (textAlign, decoration, case, trim, listStyle,
 *                   paragraphSpacing, truncate, wrap, hangPunctuation, hangLists, paragraphIndent, features, slant,
 *                   italic, underlineSkipInk, underlineColor)
 * @param {Function} set  (key, value) one setting
 * @param {Function} patch  (patch) several at once
 * @param {Object}   features  what the font carries: { gsub: Set, gpos: Set, names {tag: name}, on(tag) the layer has it on }
 * @param {Object[]} cases  the Case tabs, TabsRow tabs
 * @param {Object}   preview  { text, style } the layer's text and its type as CSS
 * @param {Object}   underline  { style, thickness, offset, auto { thickness, offset } } (thickness, offset null is Auto)
 * @param {Object}   [variable]  the font's axes { slnt, min, max, stops, weight } (absent: No variable axes)
 * @param {Function} [picker]  the colour picker the underline's ColorInputRow opens
 */
const OFF_ON = [{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]
const OffOn = ({ on, onChange }) => <TabsRow variant="track" className="w-full" tabs={OFF_ON} value={on ? 'on' : 'off'} onChange={(v) => onChange(v === 'on')} />
const num = (raw) => { const n = parseFloat(raw); return Number.isFinite(n) ? n : null }
const Field = ({ value, onCommit, icon, ...rest }) => (
  <Input size="xs" iconLeft={icon} value={value} onCommit={(text) => { const n = num(text); if (n != null) onCommit?.(n) }} className="w-full" hug {...rest} />
)

const Row = ({ label, off, tip, stacked, children }) => {
  const row = (
    <LabeledControl horizontal={!stacked} label={label} labelWidth={label.length > 12 ? 116 : undefined} aria-disabled={off || undefined} className={`${off ? 'opacity-40 [&_*]:pointer-events-none' : ''}${tip ? ' w-full' : ''}`}>
      {children}
    </LabeledControl>
  )
  return tip ? <Tooltip label={tip}>{row}</Tooltip> : row
}
const LABEL_FITS = 20
const TABS = 'w-full min-w-0 [&_button]:px-0 [&_button]:text-[11px] [&_button]:leading-[15px]'
const OWN = new Set(['aalt', 'ccmp', 'ccm_', 'locl', 'rlig', 'rvrn', 'mark', 'mkmk', 'kern', 'calt', 'dlig', 'case', 'cpsp', 'frac', 'zero', 'sups', 'subs', 'lnum', 'onum', 'smcp'])
const FEATURE_NAMES = {
  dnom: 'Fraction denominators', numr: 'Fraction numerators', ordn: 'Ordinals', pnum: 'Proportional numbers', tnum: 'Tabular numbers',
  salt: 'Stylistic alternates', sinf: 'Scientific inferiors', c2sc: 'Capitals to small caps', liga: 'Common ligatures', clig: 'Contextual ligatures',
  hlig: 'Historical ligatures', swsh: 'Swashes', titl: 'Titling', pcap: 'Petite caps', c2pc: 'Capitals to petite caps', unic: 'Unicase', hist: 'Historical forms',
}
const setNumber = (tag) => `${tag.startsWith('ss') ? 'Stylistic set' : 'Character variant'} ${Number(tag.slice(2))}`
const has = (feats, tag) => feats.gsub.has(tag) || feats.gpos.has(tag)
const SETTING_TABS = ['Basics', 'Details', 'Variable']

function Preview({ text, style }) {
  return (
    <div data-type-preview="" className="flex h-20 items-center justify-center overflow-hidden rounded-[var(--kol-radius-4)] bg-ui-field px-3">
      <span className="truncate text-2xl text-surface-on-primary" style={style}>{text}</span>
    </div>
  )
}

const DECORATION_TABS = [{ value: 'none', label: '–', tooltip: 'None' }, { value: 'underline', label: 'U', tooltip: 'Underline' }, { value: 'strikethrough', label: 'S', tooltip: 'Strikethrough' }]
const STYLE_CLASS = { solid: 'decoration-solid', dotted: 'decoration-dotted', wavy: 'decoration-wavy' }
const STYLE_TABS = Object.keys(STYLE_CLASS).map((v) => ({ value: v, label: <span className={`underline ${STYLE_CLASS[v]}`}>U</span>, tooltip: v[0].toUpperCase() + v.slice(1) }))
const pct = (v) => Math.round(v * 100) / 100

function Underline({ layer, set, patch, underline: u, picker }) {
  const off = layer.decoration !== 'underline'
  const metric = (k, v) => patch({ [`underline${k}Pct`]: v, [`underline${k}`]: undefined })
  return (
    <>
      <Row label="Decoration">
        <TabsRow variant="track" className={TABS} onChange={(v) => set('decoration', v === 'none' ? undefined : v)} value={layer.decoration ?? 'none'} tabs={DECORATION_TABS} />
      </Row>
      <div data-underline-settings="" aria-disabled={off || undefined} className={`flex flex-col gap-2 ${off ? 'opacity-40 [&_*]:pointer-events-none' : ''}`}>
        <Row label="Style">
          <TabsRow variant="track" className={TABS} onChange={(v) => set('underlineStyle', v === 'solid' ? undefined : v)} value={u.style} tabs={STYLE_TABS} />
        </Row>
        <LabeledControl label="Thickness">
          <ControlGroup className="min-w-0 flex-1" aria-label="Underline thickness" min={0.5} max={20} step={0.01} value={pct(u.thickness ?? u.auto.thickness)} formatValue={(v) => (u.thickness == null ? 'Auto' : `${v}%`)} onChange={(v) => metric('Thickness', v)}><ControlSlider /></ControlGroup>
        </LabeledControl>
        <LabeledControl label="Offset">
          <ControlGroup className="min-w-0 flex-1" aria-label="Underline offset" min={0} max={25} step={0.01} value={pct(u.offset ?? u.auto.offset)} formatValue={(v) => (u.offset == null ? 'Auto' : `${v}%`)} onChange={(v) => metric('Offset', v)}><ControlSlider /></ControlGroup>
        </LabeledControl>
        <Row label="Skip ink"><OffOn on={!!layer.underlineSkipInk} onChange={(v) => set('underlineSkipInk', v || undefined)} /></Row>
        <Row label="Color">
          <ColorInputRow variant="joined" picker={picker} label="Underline color" clearable
            value={layer.underlineColor ?? ''} onChange={(v) => set('underlineColor', v ?? undefined)} />
        </Row>
      </div>
    </>
  )
}

function Basics({ layer, set, cases, onMore }) {
  const align = layer.textAlign ?? 'center'
  return (
    <>
      <Row label="Alignment">
        <ToggleGroup ariaLabel="Alignment" className="w-full" value={align} onChange={(v) => set('textAlign', v)} options={[['left', 'text-align-left', 'Align text left'], ['center', 'text-align-center', 'Center text'], ['right', 'text-align-right', 'Align text right'], ['justify', 'text-justify-all', 'Justify text']]
          .map(([v, icon, label]) => ({ value: v, icon, ariaLabel: label }))} />
      </Row>
      <Row label="Decoration">
        <span className="flex w-full min-w-0 items-center gap-1">
          <TabsRow variant="track" className={TABS} onChange={(v) => set('decoration', v === 'none' ? undefined : v)} value={layer.decoration ?? 'none'} tabs={DECORATION_TABS} />
          <Button iconOnly="more" aria-label="More decoration" onClick={onMore} />
        </span>
      </Row>
      <Row label="Case">
        <TabsRow variant="track" className="w-full min-w-0 [&_button]:px-0" tabs={cases} value={layer.case ?? 'original'} onChange={(v) => set('case', v)} />
      </Row>
      <hr className="border-ui-line" />
      <Row label="Vertical trim" stacked>
        <TabsRow variant="track" className={TABS} tabs={[{ value: 'standard', label: 'Standard' }, { value: 'cap', label: 'Cap height' }]} value={layer.trim ?? 'standard'} onChange={(v) => set('trim', v === 'standard' ? undefined : v)} />
      </Row>
      <Row label="List style" stacked>
        <TabsRow variant="track" className={TABS} tabs={[{ value: 'none', label: 'None' }, { value: 'bullets', label: 'Bullets' }, { value: 'numbers', label: 'Numbers' }]} value={layer.listStyle ?? 'none'} onChange={(v) => set('listStyle', v === 'none' ? undefined : v)} />
      </Row>
      <Row label="Paragraph spacing">
        <Field icon="pilcrow" aria-label="Paragraph spacing" value={Math.round(layer.paragraphSpacing ?? 0)} onCommit={(n) => set('paragraphSpacing', Math.max(0, Math.round(n)))} />
      </Row>
      <Row label="Truncate text"><OffOn on={!!layer.truncate} onChange={(v) => set('truncate', v)} /></Row>
      <Row label="Wrap style">
        <MenuDropdown fused={false} ariaLabel="Wrap style" value={layer.wrap === 'balance' ? 'balance' : 'auto'} options={[{ value: 'auto', label: 'Auto' }, { value: 'balance', label: 'Balanced' }]} onChange={(v) => set('wrap', v === 'auto' ? undefined : v)} className="w-full" />
      </Row>
    </>
  )
}

function Details({ layer, set, patch, feats, cases, font }) {
  const on = feats.on
  const setFeature = (tag, v) => patch({ features: { ...(layer.features ?? {}), [tag]: v ? 1 : 0 } })
  const feature = (tag, label) => <Row key={tag} label={label} tip={label.length > LABEL_FITS ? label : undefined} off={!has(feats, tag)}><OffOn on={on(tag)} onChange={(v) => setFeature(tag, v)} /></Row>
  const numStyle = on('lnum') ? 'lnum' : on('onum') ? 'onum' : 'default'
  const numPos = on('subs') ? 'subs' : on('sups') ? 'sups' : 'normal'
  const sets = [...feats.gsub].filter((t) => /^ss\d\d$/.test(t)).sort()
  const more = [...new Set([...feats.gsub, ...feats.gpos])].filter((t) => !OWN.has(t) && !/^ss\d\d$/.test(t)).sort()
  return (
    <>
      <DividerLabel>Indentation</DividerLabel>
      <Row label="Hanging punctuation"><OffOn on={!!layer.hangPunctuation} onChange={(v) => set('hangPunctuation', v)} /></Row>
      <Row label="Hanging lists"><OffOn on={!!layer.hangLists} onChange={(v) => set('hangLists', v)} /></Row>
      <Row label="Paragraph indent">
        <Field aria-label="Paragraph indent" value={Math.round(layer.paragraphIndent ?? 0)} onCommit={(n) => set('paragraphIndent', Math.round(n))} />
      </Row>
      <DividerLabel>Letter case</DividerLabel>
      <Row label="Case">
        <TabsRow variant="track" className="w-full min-w-0 [&_button]:px-0" tabs={cases} value={layer.case ?? 'original'} onChange={(v) => set('case', v)} />
      </Row>
      {feature('case', 'Case-sensitive forms')}
      {feature('cpsp', 'Capital spacing')}
      <DividerLabel>Numbers</DividerLabel>
      <Row label="Style" off={!has(feats, 'lnum') && !has(feats, 'onum')}>
        <TabsRow variant="track" className={TABS} value={numStyle}
          onChange={(v) => patch({ features: { ...(layer.features ?? {}), lnum: v === 'lnum' ? 1 : 0, onum: v === 'onum' ? 1 : 0 } })}
          tabs={[
            { value: 'default', label: '–', tooltip: 'Default' },
            { value: 'lnum', label: <span style={{ ...font, fontFeatureSettings: '"lnum" 1' }}>17</span>, tooltip: 'Lining', disabled: !has(feats, 'lnum') },
            { value: 'onum', label: <span style={{ ...font, fontFeatureSettings: '"onum" 1' }}>17</span>, tooltip: 'Old style', disabled: !has(feats, 'onum') },
          ]} />
      </Row>
      <Row label="Position" off={!has(feats, 'subs') && !has(feats, 'sups')}>
        <TabsRow variant="track" className={TABS} value={numPos}
          onChange={(v) => patch({ features: { ...(layer.features ?? {}), subs: v === 'subs' ? 1 : 0, sups: v === 'sups' ? 1 : 0 } })}
          tabs={[
            { value: 'subs', label: 'A₂', tooltip: 'Subscript', disabled: !has(feats, 'subs') },
            { value: 'normal', label: 'A2', tooltip: 'Normal' },
            { value: 'sups', label: 'A²', tooltip: 'Superscript', disabled: !has(feats, 'sups') },
          ]} />
      </Row>
      {feature('frac', 'Fractions')}
      {feature('zero', 'Slashed zero')}
      <DividerLabel>Letterforms</DividerLabel>
      {feature('dlig', 'Rare ligatures')}
      {feature('calt', 'Contextual alternates')}
      {sets.length > 0 && <DividerLabel>Stylistic sets</DividerLabel>}
      {sets.map((t) => feature(t, feats.names[t] ?? setNumber(t)))}
      <DividerLabel>Horizontal spacing</DividerLabel>
      {feature('kern', 'Kerning pairs')}
      {more.length > 0 && <DividerLabel>More features</DividerLabel>}
      {more.map((t) => feature(t, feats.names[t] ?? FEATURE_NAMES[t] ?? (/^cv\d\d$/.test(t) ? setNumber(t) : t)))}
    </>
  )
}

function Variable({ layer, patch, vf }) {
  if (!vf) return <p className="text-[11px] leading-[15px] text-oq-64">No variable axes</p>
  return (
    <>
      {vf.slnt != null && (
        <LabeledControl label="Slant">
          <ControlGroup className="min-w-0 flex-1" aria-label="Slant" min={vf.slnt} max={0} step={0.5} value={Number.isFinite(layer.slant) ? layer.slant : layer.italic ? vf.slnt : 0} onChange={(v) => patch({ slant: v, italic: v < 0 })}><ControlSlider /></ControlGroup>
        </LabeledControl>
      )}
      <LabeledControl label="Weight">
        <ControlGroup className="min-w-0 flex-1" aria-label="Weight" min={vf.min} max={vf.max} step={1} value={vf.weight} onChange={(v) => patch({ weight: Math.round(v) })}><ControlSlider stops={vf.stops} /></ControlGroup>
      </LabeledControl>
    </>
  )
}

export default function PopoverTypeSettings({ anchor, open, onClose, layer, set, patch, features, cases, preview, underline: u, variable, picker }) {
  const [tab, setTab] = useState('Basics')
  const [underline, setUnderline] = useState(false)
  const view = underline && tab === 'Basics'
  return (
    <PopoverPanel anchor={anchor} open={open} onClose={onClose} aria-label="Type settings" className="max-h-120"
      leading={view
        ? (
          <span className="flex min-w-0 items-center gap-1 text-[11px] leading-[15px]">
            <Button iconOnly="arrow-left" aria-label="Back to Basics" onClick={() => setUnderline(false)} />
            <span className="text-oq-64">Basics</span><span className="text-oq-64">/</span><span className="text-surface-on-primary">Underline</span>
          </span>
        )
        : <TabsRow variant="track" tabs={SETTING_TABS} value={tab} onChange={setTab} />}>
      <div className="flex flex-col gap-2 px-4 pb-4 [&_.kol-labeled-control-label]:text-[11px] [&_.kol-labeled-control-label]:leading-[15px]" data-type-tab={view ? 'Underline' : tab}>
        <Preview {...preview} />
        {tab === 'Basics' && (underline ? <Underline layer={layer} set={set} patch={patch} underline={u} picker={picker} /> : <Basics layer={layer} set={set} cases={cases} onMore={() => setUnderline(true)} />)}
        {tab === 'Details' && <Details layer={layer} set={set} patch={patch} feats={features} cases={cases} font={{ fontFamily: preview?.style?.fontFamily }} />}
        {tab === 'Variable' && <Variable layer={layer} patch={patch} vf={variable} />}
      </div>
    </PopoverPanel>
  )
}
