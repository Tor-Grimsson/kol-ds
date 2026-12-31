import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Input from '../atoms/Input.jsx'
import OriginPicker from '../atoms/OriginPicker.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/* taxonomy-ok: organism, the type lab's three info boxes, composed from Input, OriginPicker and Tooltip beside TypeScreenChrome */
/**
 * TypeInfoLetter and TypeInfoSelection: the info boxes at the foot of the type lab's edit view, from kol-fxr's
 * `typelab/views/InfoBoxes.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.10): Glyphs' edit view (plan 91 12.10, a
 * named departure in the Figma law). Two rounded boxes side by side, in the UI sans, never mono.
 * TypeInfoLetter: the glyph's info box. The glyph's name centred with its Unicode value at the right; under it the left side-bearing, the
 * width in the middle and the right side-bearing. With the caret between two letters, the pair's kern under the width. Glyphs' metric keys and kerning groups are not drawn.
 * TypeInfoSelection: the selection's info box. The origin picker, X and Y of the selection's box at that origin, its width and height, the count
 * of points and of points selected, and with two points picked the distance between them.
 * Both boxes are 60 high, with the kern row or without it (plan-2026-12-31-what-fxr-draws-that-kol-lacks 13.1); 223 and
 * at least 216 wide, the figures 11 (Glyphs' cap 8.4: 11.6).
 * EDITABLE, AS GLYPHS': each value is KOL's Input `bare` (text that takes a caret, no field drawn round it). They hold no
 * glyph: the app hands in the numbers and takes the commits.
 *
 * TypeInfoLetter:    name, unicode (hex, no U+), lsb, width, rsb; numbers { setLsb, setWidth, setRsb } or null (read only).
 *                    `kern` adds a row with the pair's kern under the width: `pair` its name, such as `h v`, `onKern(n)` takes
 *                    the new value (left out: read only). No row while `kern` is null; a pair with no kern is 0.
 * TypeInfoSelection: box { x0, y0, x1, y1 } of the selection (or the glyph when nothing is selected), or null; `points`
 *                    all, `picked` selected, `contours` the paths; `distance` between two picked points, else null;
 *                    onBox(next) moves and sizes what the box holds to the box `next`.
 * TypeInfoNib:       the picked points' nib, from kol-fxr's `typelab/InkBar.jsx`: width, height, angle, to a tenth, null where
 *                    the points differ (reads Mix); numbers { setWidth, setHeight, setAngle } or null (read only);
 *                    `children` after them, for the app's style menu and buttons.
 */

const n = (v) => Math.round(v)
const BOX = 'pointer-events-auto rounded-[var(--kol-radius-8)] bg-surface-secondary px-3 font-sans text-[11px] leading-4 font-normal text-surface-on-primary'
const Key = ({ children }) => <span className="text-(--kol-oq-48)">{children}</span>
function Num({ value, onCommit, align = 'left', round = n, ...rest }) {
  const on = (t) => { const v = Number(String(t).replace(',', '.')); if (t !== '' && Number.isFinite(v)) onCommit(v) }
  return <Input variant="bare" value={String(round(value))} onCommit={on} minChars={2} disabled={!onCommit}
    inputClassName={`h-4 w-full min-w-0 rounded-[var(--kol-radius-2)] hover:bg-(--kol-fg-04) focus:bg-ui-field ${align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : ''}`}
    className="w-full" {...rest} />
}

export function TypeInfoLetter({ name, unicode, lsb, width, rsb, numbers, pair, kern, onKern }) {
  return (
    <div className={`${BOX} grid h-[60px] w-[223px] grid-cols-3 content-center gap-x-1 ${kern == null ? 'gap-y-2' : 'gap-y-0.5'}`} data-info-box="letter">
      <span />
      <span className="truncate text-center text-[12px] font-[450]" data-v="name">{name}</span>
      <span className="text-right" data-v="code"><Key>{unicode}</Key></span>
      <span data-v="lsb"><Num value={lsb} onCommit={numbers?.setLsb} aria-label="Left side-bearing" data-letter-lsb /></span>
      <span data-v="width"><Num value={width} onCommit={numbers?.setWidth} align="center" aria-label="Width" data-letter-width /></span>
      <span data-v="rsb"><Num value={rsb} onCommit={numbers?.setRsb} align="right" aria-label="Right side-bearing" data-letter-rsb /></span>
      {kern != null && <>
        <span className="truncate" data-v="pair"><Key>{pair}</Key></span>
        <span data-v="kern"><Num value={kern} onCommit={onKern} align="center" aria-label={pair ? `Kern ${pair}` : 'Kern'} data-letter-kern /></span>
      </>}
    </div>
  )
}

export function TypeInfoSelection({ box, points, picked, contours, distance, onBox }) {
  const [origin, setOrigin] = useState([0, 1])
  const x = box ? box.x0 + (box.x1 - box.x0) * origin[0] : 0
  const y = box ? box.y1 - (box.y1 - box.y0) * origin[1] : 0
  const w = box ? box.x1 - box.x0 : 0, h = box ? box.y1 - box.y0 : 0
  const set = box && onBox ? (k) => (v) => {
    const ox = box.x0 + w * origin[0], oy = box.y1 - h * origin[1]
    const nw = k === 'w' ? Math.max(1, v) : w, nh = k === 'h' ? Math.max(1, v) : h
    const nx = k === 'x' ? v : ox, ny = k === 'y' ? v : oy
    const x0 = nx - nw * origin[0], y1 = ny + nh * origin[1]
    onBox({ x0, x1: x0 + nw, y0: y1 - nh, y1 })
  } : () => null
  return (
    <div className={`${BOX} flex h-[60px] min-w-[216px] items-center gap-3`} data-info-box="selection" data-contours={contours}>
      <OriginPicker value={origin} onChange={setOrigin} ariaLabel="Origin" size="xs" />
      <span className="flex w-12 flex-col"><span className="flex gap-1" data-v="x"><Key>X</Key><Num value={x} onCommit={set('x')} aria-label="X" data-box-x /></span>
        <span className="flex gap-1" data-v="y"><Key>Y</Key><Num value={y} onCommit={set('y')} aria-label="Y" data-box-y /></span></span>
      <span className="flex w-12 flex-col"><span className="flex items-center gap-1" data-v="w"><span className="rotate-90 text-(--kol-oq-48)"><IconLoader name="arrows-vertical" size={12} /></span><Num value={w} onCommit={set('w')} aria-label="Width of the selection" data-box-w /></span>
        <span className="flex items-center gap-1" data-v="h"><span className="text-(--kol-oq-48)"><IconLoader name="arrows-vertical" size={12} /></span><Num value={h} onCommit={set('h')} aria-label="Height of the selection" data-box-h /></span></span>
      <span className="ml-auto flex flex-col"><Tooltip label="Points" asChild><span className="flex items-center gap-1.5"><span className="text-(--kol-oq-48)"><IconLoader name="square" size={10} /></span><span data-v="points" data-points={points}>{points}</span></span></Tooltip>
        <Tooltip label="Selected" asChild><span className="flex items-center gap-1.5"><span className="m-px size-2 rounded-[var(--kol-radius-2)] bg-(--kol-oq-48)" /><span data-v="picked">{picked}</span></span></Tooltip></span>
      {distance != null && <span className="flex flex-col"><Key>Distance</Key><span data-v="distance" data-distance={distance}>{distance}</span></span>}
    </div>
  )
}

const tenth = (v) => (v == null ? '' : Math.round(v * 10) / 10)

export function TypeInfoNib({ width, height, angle, numbers, children }) {
  const field = (name, letter, value, onCommit) => (
    <span className="flex w-12 items-center gap-1" data-v={name}><Key>{letter}</Key><Num value={value} round={tenth} placeholder={value == null ? 'Mix' : undefined} onCommit={onCommit} aria-label={`Nib ${name}`} data-nib={name} /></span>
  )
  return (
    <div className={`${BOX} flex h-[41px] items-center gap-3`} data-info-box="nib">
      {field('width', 'W', width, numbers?.setWidth)}
      {field('height', 'H', height, numbers?.setHeight)}
      {field('angle', '∠', angle, numbers?.setAngle)}
      {children}
    </div>
  )
}
