import { PhoneWindowRail } from '@kolkrabbi/kol-component'
import PhoneNav from './PhoneNav.jsx'
import PhonePage from './PhonePage.jsx'
import PhoneScreen from './PhoneScreen.jsx'

/* taxonomy-ok: organism, a phone's whole frame: the screen, the places bar and the one rail */

/**
 * PhoneLayout: An app's frame on a phone. The title, the margins, the safe areas, the places bar at the foot and the one
 * rail that menus and settings open in. The app passes its places and its content; what stands inside is its own.
 *
 * With `title` the screen is a list page (`PhonePage`), with `bar` a working screen (`PhoneScreen`). With neither, the
 * children bring their own `PhonePage` or `PhoneScreen` and the layout adds the frame alone, so an app can mount it once
 * round its router.
 *
 * @param {Array}     [places]          PhoneNav's `items`, a place's `menu` with them; unset, no places bar
 * @param {string}    [currentPath='/'] the open path
 * @param {Function}  [onNavigate]      `(path)`, a place is pressed
 * @param {'menu'|'list'} [more='menu'] how More shows the places past the bar
 * @param {boolean}   [nav=true]        off on a screen that owns the foot (an editor, a board)
 * @param {ReactNode} [title]           a list page's large title
 * @param {ReactNode} [end]             at the title's right
 * @param {ReactNode} [action]          the page's one press, fixed over the places bar
 * @param {boolean}   [bleed=false]     the page runs edge to edge and keeps the margin itself
 * @param {boolean}   [wide=false]      the page fills a tablet held upright; off, its column is at most 680
 * @param {Object}    [bar]             PhoneTitleBar's props, for a working screen
 * @param {ReactNode} [under]           fixed under that bar
 * @param {Array}     [foot]            PhoneNav's `tools`; the places bar is not drawn with it
 * @param {Object}    [rail]            what is open in the rail, `{ title, content, onClose, end, flush }`; unset, nothing is
 * @param {ReactNode} children          the screen
 */
export default function PhoneLayout({
  places = [], currentPath = '/', onNavigate, more = 'menu', nav = true,
  title, end, action, bleed = false, wide = false, bar, under, foot, rail, children, className = '', ...rest
}) {
  const hasNav = nav && !foot && places.length > 0
  let screen = children
  if (title != null) screen = <PhonePage title={title} end={end} action={action} bleed={bleed} wide={wide} bar={hasNav}>{children}</PhonePage>
  else if (bar) screen = <PhoneScreen bar={bar} under={under} foot={foot} nav={hasNav}>{children}</PhoneScreen>
  return (
    <div data-density="phone" data-phone-layout {...rest} className={`fixed inset-0 overflow-hidden bg-surface-primary text-surface-on-primary ${className}`.trim()}>
      {screen}
      {hasNav && <PhoneNav items={places} currentPath={currentPath} onNavigate={onNavigate} more={more} ariaLabel="Places" />}
      {rail && <PhoneWindowRail title={rail.title} onClose={rail.onClose} end={rail.end} flush={rail.flush}>{rail.content}</PhoneWindowRail>}
    </div>
  )
}
