import { cloneElement, isValidElement, useEffect, useState } from 'react'
import { useMediaQuery, usePrefersReducedMotion, VectorLoader } from '@kolkrabbi/kol-component'
import PhoneNav from './PhoneNav.jsx'
import WalkthroughPanel from './WalkthroughPanel.jsx'
import FloatActionMenu from './FloatActionMenu.jsx'
import AccountForm from './AccountForm.jsx'
import { useHubTour } from './hubTour.js'

/* taxonomy-ok: organism — a whole page: the stage, the sign-in form and the actions over it */

/**
 * HubLanding — A hub's front page when nobody is signed in.
 *
 * The app's stage fills the window, with its mark at the top left and a round button of actions at the top right. The
 * sign-in form slides in at the left, and on a phone stands in a box over the stage. AppHub draws it in place of HubHome.
 *
 * @param {Object}      app               `{ name, logomark }`; the logomark is an SVG's address
 * @param {ReactNode}   [stage]           what fills the window; one with `intro` holds the rest back until its `onIntroBreath`
 * @param {Object}      [action]          `{ label, onClick }`, the app's one action, first in the round button
 * @param {Array}       [walkthrough]     WalkthroughPanel's steps; they add a Walkthrough action
 * @param {boolean}     [touring]         the walkthrough is open, when you hold it
 * @param {Function}    [onTouringChange] `(open) => void`
 * @param {Object}      [signInAction]    `{ label, icon, onPress }`, last in the round button
 * @param {Function}    [signedOutActions] `(actions) => actions`, to change the round button's rows
 * @param {Object}      [signInForm]      AccountForm's props with `open` and `onClose`; Escape closes it
 * @param {Array}       [chromes]         `[{ icon, label, onPress }]`, the app's places in a PhoneNav on a phone
 * @param {Array}       [dockMore]        PhoneNav's rows after the chromes
 * @param {boolean}     [actionsInBar=false] the shell draws its own phone bar, so this page draws none
 * @param {ElementType} [iconComponent]   draws the icons in place of IconLoader
 */
const CHROME_FADE = {
  hold: '[&>:not([data-hub-stage])]:opacity-0 [&>.contents>*]:opacity-0',
  show: '[&>:not([data-hub-stage])]:transition-opacity [&>:not([data-hub-stage])]:duration-700 [&>:not([data-hub-stage])]:delay-800 '
    + '[&>.contents>*]:transition-opacity [&>.contents>*]:duration-700 [&>.contents>*]:delay-800',
}

export default function HubLanding({
  app = {}, stage, action, walkthrough, touring: touringProp, onTouringChange, signInAction, signedOutActions, signInForm,
  chromes = [], dockMore, actionsInBar = false, iconComponent,
}) {
  const formOpen = !!signInForm?.open
  useEffect(() => {
    if (!formOpen) return undefined
    const onKey = (e) => { if (e.key === 'Escape') signInForm.onClose?.() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [formOpen]) // eslint-disable-line react-hooks/exhaustive-deps
  const reduced = usePrefersReducedMotion()
  const introStage = isValidElement(stage) && !!stage.props.intro
  const [chrome, setChrome] = useState(() => (introStage && !reduced ? 'hold' : null))
  useEffect(() => {
    if (chrome !== 'show') return undefined
    const t = setTimeout(() => setChrome(null), 1500)
    return () => clearTimeout(t)
  }, [chrome])
  const narrow = useMediaQuery('(max-width: 767px)')
  const { touring, steps, close, actions } = useHubTour({ walkthrough, action, touring: touringProp, onTouringChange })
  const outDefaults = [...actions, ...(signInAction ? [signInAction] : [])]
  const outActions = typeof signedOutActions === 'function' ? signedOutActions(outDefaults) ?? [] : outDefaults
  const { open: _o, onClose: _c, ...form } = signInForm ?? {}
  return (
    <div className={`fixed inset-y-0 right-0 left-[var(--kol-shell-rail-width)] overflow-hidden${chrome ? ` ${CHROME_FADE[chrome]}` : ''}`} data-hub-signed-out>
      <div className={`absolute inset-0 bg-surface-secondary transition-opacity duration-300 max-md:hidden ${formOpen ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
      {stage && <div className={`absolute inset-0 transition-transform duration-300 ${formOpen ? 'md:translate-x-[336px]' : ''}`} aria-hidden="true" data-hub-stage>{introStage
        ? cloneElement(stage, { onIntroBreath: () => { stage.props.onIntroBreath?.(); setChrome((c) => (c === 'hold' ? 'show' : c)) } })
        : stage}</div>}
      {signInForm && (
        <aside aria-label={form.title} aria-hidden={!formOpen} inert={!formOpen} className={`absolute inset-y-0 left-0 w-[672px] px-16 flex flex-col justify-center bg-surface-primary transition-transform duration-300 max-md:hidden ${formOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          {formOpen && <AccountForm {...form} />}
        </aside>
      )}
      {formOpen && (
        <div className="md:hidden absolute inset-x-4 top-1/2 -translate-y-1/2">
          <div className="kol-overlay-surface w-[340px] max-w-full rounded-[var(--kol-radius-12)] bg-surface-secondary p-5">
            <AccountForm {...form} />
          </div>
        </div>
      )}
      {app.logomark && (
        <div className="absolute z-10 left-4 top-6 w-12 h-12 md:left-16 md:top-16 md:w-28 md:h-28 text-emphasis">
          <VectorLoader src={app.logomark} size="100%" role="img" aria-label={app.name} />
        </div>
      )}
      {outActions.length > 0 && <FloatActionMenu actions={outActions} icon="plus" className="absolute z-10 right-4 top-6 md:right-16 md:top-16" />}
      {narrow && !actionsInBar && chromes.length > 0 && <PhoneNav items={[...chromes.map((c) => ({ id: c.label, label: c.label, icon: c.icon, onPress: c.onPress })), ...(dockMore ?? [])]} iconComponent={iconComponent} />}
      {touring && steps.length > 0 && (
        <div className="absolute inset-x-4 top-24 md:left-16 md:right-auto md:top-52 md:w-[560px]">
          <WalkthroughPanel steps={steps} iconComponent={iconComponent} onClose={close} />
        </div>
      )}
    </div>
  )
}
