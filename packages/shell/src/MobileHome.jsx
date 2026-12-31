import { Avatar } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import HomeSections from './HomeSections.jsx'
import PhonePage from './PhonePage.jsx'

/* taxonomy-ok: organism, an app's whole Home on mobile */

/**
 * MobileHome: An app's Home on mobile. The title with the user's picture, then the app's sections in the order it gives them, over the nav.
 * Start is a section of `presses`, big buttons in a stack, and one can open a menu. Recents is a section of `files`. A
 * section with `content` is the app's own part and can stand in any place. `HomePhone` and `ChassisHome` draw it on mobile.
 *
 * @param {ReactNode} [title='Home']
 * @param {Object}    [user]      `{ name, email, picture }`, signed in
 * @param {Function}  [onAvatar]  the user's picture is pressed: settings, or signed out a sign-in; unset, no picture
 * @param {ReactNode} [end]       before the picture, at the title's right
 * @param {ReactNode} [under]     a row under the title
 * @param {Array}     sections    HomeSections' `sections`
 * @param {ReactNode} [children]  after the sections
 */
export default function MobileHome({ title = 'Home', user, onAvatar, end = null, under = null, sections = [], children, ...rest }) {
  const initial = (user?.name || user?.email)?.[0]?.toUpperCase()
  return (
    <div className="fixed inset-0 bg-surface-primary font-[family-name:var(--kol-font-family-sans)] text-surface-on-primary" data-mobile-screen data-mobile-home {...rest}>
      <PhonePage bleed title={title} end={(end || onAvatar) && (
        <>
          {end}
          {onAvatar && (
            <button type="button" aria-label={user ? 'Settings' : 'Log in'} onClick={onAvatar} className="flex size-11 items-center justify-end outline-none" data-avatar>
              {user ? <Avatar size="sm" initial={initial} src={user.picture ?? undefined} className="[--kol-avatar-bg:var(--kol-ui-field)]" /> : <IconLoader name="user" size={20} />}
            </button>
          )}
        </>
      )}>
        {under}
        <HomeSections sections={sections} phone />
        {children}
      </PhonePage>
    </div>
  )
}
