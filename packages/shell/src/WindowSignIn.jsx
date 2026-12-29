import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Button, Input, ModalDialog, useMobile } from '@kolkrabbi/kol-component'
import { PhoneWindowRail } from './PhoneScreen.jsx'

/* taxonomy-ok: organism, a ModalDialog holding Inputs, a Link and the footer Buttons */
/**
 * WindowSignIn: The sign-in window. the sign-in window over the screen, from kol-fxr's `editor/app/WindowSignIn.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.16). AccountForm's job in a window: the same data (a side's title, fields, button,
 * footer line, check and done line) in a movable dialog, the fields under its title, Cancel and the button in its
 * footer. The host switches sides by handing in another side; what was typed in a field of the same id stays. A
 * `notice` (no account server, say) draws the window with only that line and OK. On mobile it stands in a rail from the
 * foot (`PhoneWindowRail`), the same fields and buttons at the phone's sizes.
 *
 * @param {string}   title    the window's title ("Sign in", "Create account", "Request an invite")
 * @param {Array}    fields   `[{ id, placeholder, type?, autoComplete? }]`; the placeholder is the field's name
 * @param {string}   okLabel  the button
 * @param {Object}   footer   `{ text, link, onPress }`: "Don't have an account? Sign up"
 * @param {Function} onSubmit (values) => Promise; a throw shows its `message` under the fields
 * @param {Function} check    (values) => string or null; a message stops the submit
 * @param {string}   done     a line shown after success (Request sent.)
 * @param {string}   side     the side shown, as `data-side`
 * @param {string}   notice   draws the notice window in place of the form
 * @param {Function} onClose
 */
export default function WindowSignIn({ title, fields = [], okLabel, footer, onSubmit, check, done, side, notice, onClose }) {
  const phone = useMobile()
  const [vals, setVals] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => { setError('') }, [title])

  if (notice) {
    if (phone) return createPortal(
      <PhoneWindowRail title={title} onClose={onClose} fit>
        <div className="flex flex-col gap-4" data-window="sign-in">
          <p className="kol-ui-help text-oq-64">{notice}</p>
          <Button variant="accent" className="w-full" onClick={onClose}>OK</Button>
        </div>
      </PhoneWindowRail>, document.body)
    return (
      <ModalDialog open movable="sign-in" onClose={onClose} title={title}
        footer={<><span className="flex-1" /><Button variant="accent" onClick={onClose}>OK</Button></>}>
        <div className="flex flex-col gap-3 px-4 pb-4" data-window="sign-in">
          <p className="text-[11px] leading-[15px] text-oq-64">{notice}</p>
        </div>
      </ModalDialog>
    )
  }

  const submit = async (e) => {
    e.preventDefault()
    const v = Object.fromEntries(fields.map((f) => [f.id, vals[f.id] ?? '']))
    const bad = check?.(v)
    if (bad) { setError(bad); return }
    setBusy(true); setError('')
    try { await onSubmit?.(v) } catch (err) { setError(err?.message ?? String(err)) } finally { setBusy(false) }
  }

  const small = phone ? 'kol-ui-help' : 'text-[11px] leading-[15px]'
  const form = (
    <form id="kolbox-sign-in" onSubmit={submit} className={`flex flex-col gap-2 ${phone ? '' : 'px-4 pb-4'}`} data-window="sign-in" data-side={side}>
      {fields.map((f, i) => (
        <Input size="sm" preset="rail" key={`${side ?? title}-${f.id}`} aria-label={f.placeholder} placeholder={f.placeholder}
          type={f.type ?? 'text'}
          autoComplete={f.autoComplete} autoFocus={i === 0} value={vals[f.id] ?? ''}
          onChange={(e) => setVals((o) => ({ ...o, [f.id]: e.target.value }))} />
      ))}
      {error && <p className={`${small} text-ui-error`} role="alert">{error}</p>}
      {done && <p className={`${small} text-oq-64`}>{done}</p>}
      {footer && (
        <p className={`${small} text-oq-64`}>
          {footer.text}{' '}
          <Button variant="text" onClick={footer.onPress} className="h-auto! border-0! p-0! [font:inherit]! tracking-[inherit]!">{footer.link}</Button>
        </p>
      )}
    </form>
  )
  if (phone) return createPortal(
    <PhoneWindowRail title={title} onClose={onClose} fit>
      {form}
      <div className="flex gap-2">
        <Button className="flex-1" onClick={onClose}>Cancel</Button>
        <Button variant="accent" className="flex-1" type="submit" form="kolbox-sign-in" disabled={busy}>{okLabel}</Button>
      </div>
    </PhoneWindowRail>, document.body)

  return (
    <ModalDialog open movable="sign-in" onClose={onClose} title={title}
      footer={(
        <>
          <span className="flex-1" />
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="accent" type="submit" form="kolbox-sign-in" disabled={busy}>{okLabel}</Button>
        </>
      )}>
      {form}
    </ModalDialog>
  )
}
