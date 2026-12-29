import { useLayoutEffect, useRef, useState } from 'react'
import { LabeledControl, PhoneRail, ToggleGroup, useCanvasViewport } from '@kolkrabbi/kol-component'
import MobileTools from './MobileTools.jsx'
import MobileTopBlur from './MobileTopBlur.jsx'
import PhoneNav from './PhoneNav.jsx'
import PhoneTopBar, { PhoneFilled } from './PhoneTopBar.jsx'

/* taxonomy-ok: organism, a whole working screen on mobile: the picture, the row over it and the rail or the tools at its foot */

const START = { zoom: 1, x: 0, y: 0 }

/** the picture under the fingers: one drags it, two make it bigger; it is moved as one layer */
function Picture({ label, onMoved, children }) {
  const ref = useRef(null)
  const { view, transform } = useCanvasViewport({ ref, defaultView: START, minZoom: 1, maxZoom: 8, touch: 'studio', fpsKey: null })
  const moved = view.zoom !== 1 || view.x !== 0 || view.y !== 0
  useLayoutEffect(() => { onMoved(moved) }, [moved]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={ref} role="group" aria-label={label} className="absolute inset-0 touch-none overflow-hidden" data-mobile-work-picture>
      <div className="absolute inset-0 origin-top-left px-(--kol-phone-margin) pt-(--kol-mobile-work-top) will-change-transform" style={{ transform }}>{children}</div>
    </div>
  )
}

function Tabs({ label, options, value, onChange }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const bar = ref.current
    const on = bar?.querySelector('[aria-pressed="true"]')
    if (!on || bar.scrollWidth <= bar.clientWidth) return
    const b = bar.getBoundingClientRect(), o = on.getBoundingClientRect()
    bar.scrollBy({ left: o.left + o.width / 2 - b.left - b.width / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [value, options.length])
  return (
    <div ref={ref} className="w-full touch-pan-x overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-full [scrollbar-width:none]" data-mobile-work-tabs>
      <ToggleGroup ariaLabel={label} className="min-w-full [&>button]:px-2!" options={options} value={value} onChange={onChange} />
    </div>
  )
}

/**
 * MobileWork: A screen on mobile where one thing is made: a picture, a patch, a rack. The picture fills the whole screen behind the controls. It starts below
 * the top row and goes behind it when it is moved or made bigger; then the status bar's blur is drawn and the name gets the buttons' fill. The controls
 * stand in a rail at the foot, or as `tools` in a bar.
 *
 * The app's own canvas is the `children` and reads where the top row ends from `--kol-mobile-work-top`. With `zoom` KOL moves it: a finger drags,
 * two make it bigger.
 *
 * @param {ReactNode} title, [sub]  the name, and the line under it
 * @param {Function}  [onBack], [onName], [onStep]  PhoneTopBar's: the way back, the name's list, `(-1 | 1)` for the two steps
 * @param {string}    [nameLabel]
 * @param {Object}    [primary]     `{ label, icon, onPress }`, such as Export, drawn as its icon
 * @param {Array}     [more]        the dots' menu, `[[{ label, icon?, run }]]`
 * @param {ReactNode} [top]         the app's own row in place of that one
 * @param {boolean}   [zoom=false]  KOL moves the picture
 * @param {boolean}   [moved]       the app moves its own picture and says when it is away from its start
 * @param {Object}    [rail]        the rail: `{ tools, action, head, tabs, tab, onTab, rows, content, flush, catalog, onCloseCatalog, rest, onRest, half, label }`.
 *                                  `tools` are MobileTools', `action` is `{ label, icon?, onPress }` or a node, the one blue button; `head` is a node in place of both;
 *                                  `tabs` is `[{ value, label }]`, which scroll sideways when they do not fit, or a node; a row is `{ label, control }`; `content` stands after the rows; `flush` runs it edge to edge
 * @param {Array}     [tools]       PhoneNav's `tools` (`lit` is one that is on), a bar at the foot in place of the rail, or under the open one
 * @param {ReactNode} [over]        over the picture, from the top row to 8 above the bar: a plain child stands at the foot, a positioned one such as OutputFrame anywhere in it
 * @param {ReactNode} children      the picture
 */
export default function MobileWork({ title, sub, onBack, onName, nameLabel, onStep, prevLabel, nextLabel, primary, more, top, zoom = false, moved, rail, tools, over = null, children, className = '', ...rest }) {
  const bar = useRef(null)
  const foot = useRef(null)
  const [ownRest, setOwnRest] = useState('half')
  const [own, setOwn] = useState(false)
  const r = rail
  const head = r && (r.head ?? ((r.tools || r.action) && (
    <>
      {r.tools && <MobileTools tools={r.tools} />}
      <span className="flex-1" />
      {r.action && (r.action.$$typeof ? r.action : <PhoneFilled icon={r.action.icon} onClick={r.action.onPress}>{r.action.label}</PhoneFilled>)}
    </>
  )))
  const tabs = r && (Array.isArray(r.tabs)
    ? <Tabs label={r.label ?? 'Settings'} options={r.tabs} value={r.tab} onChange={r.onTab} />
    : r.tabs)
  return (
    <div data-density="phone" data-mobile-work data-moved={(moved ?? own) || undefined} {...rest} className={`fixed inset-0 overflow-hidden bg-surface-primary text-surface-on-primary ${className}`.trim()}>
      <div data-density="desk" className="absolute inset-0" data-mobile-work-stage>
        {zoom ? <Picture label={typeof title === 'string' ? title : nameLabel} onMoved={setOwn}>{children}</Picture> : children}
      </div>
      <MobileTopBlur />
      {top ?? <PhoneTopBar ref={bar} title={title} sub={sub} onBack={onBack} onName={onName} nameLabel={nameLabel} onStep={onStep} prevLabel={prevLabel} nextLabel={nextLabel} primary={primary} more={more} />}
      {over && <div className="pointer-events-none absolute inset-x-2 top-(--kol-mobile-work-top) bottom-[91px] z-20 flex flex-col justify-end *:pointer-events-auto" data-mobile-work-over>{over}</div>}
      <span ref={foot} aria-hidden="true" className="pointer-events-none invisible absolute top-(--kol-mobile-work-top) left-0 h-[min(calc(100vw-16px),46dvh)] w-px" />
      {tools && <PhoneNav tools={tools} />}
      {r && (
        <PhoneRail label={r.label} rest={r.rest ?? ownRest} onRest={r.onRest ?? setOwnRest} top={r.top ?? (top ? 'safe' : bar)} half={r.half ?? foot} head={head} tabs={tabs} catalog={r.catalog} onCloseCatalog={r.onCloseCatalog} bottomClear={r.bottomClear ?? (tools ? 91 : 0)}>
          {r.rows && (
            <div className="flex flex-col px-(--kol-phone-margin) pt-2 [&_.kol-labeled-control-row]:min-h-11 [&_.kol-labeled-control-cell]:flex [&_.kol-labeled-control-cell]:gap-2" data-mobile-work-rows>
              {r.rows.map((x) => <LabeledControl key={x.id ?? x.label} horizontal label={x.label} labelWidth={64}>{x.control}</LabeledControl>)}
            </div>
          )}
          {r.content && (r.flush ? r.content : <div className="flex flex-col gap-3 px-(--kol-phone-margin) pt-2" data-mobile-work-content>{r.content}</div>)}
        </PhoneRail>
      )}
    </div>
  )
}
