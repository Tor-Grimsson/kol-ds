import { useState } from 'react'
import { Button, Input, ModalShell, useMobile } from '@kolkrabbi/kol-component'
import { safeNext } from './connection.js'

/* taxonomy-ok: organism, a whole page: a ModalShell holding Inputs and a Button, on a ground */

const PASSWORD = [{ id: 'password', placeholder: 'Password', type: 'password', autoComplete: 'current-password' }]

/**
 * SignInPage: A locked app's sign-in page. The whole screen is a sunken ground with a pattern of dots, or the host's
 * `picture` under a dark wash, and the form stands still in KOL's window in its middle. It reads `?next=`, signs in
 * through the connection, shows a failure in the form, and on success goes to `next` when `safeNext` allows it, else
 * to `fallback`. An open app uses `WindowSignIn` instead.
 *
 * @param {Object}   connection  the account connection (`signIn(values)`; see `connection.js`)
 * @param {string[]} allow       the origins `next` may return to, beside this page's own
 * @param {string}   fallback    where to go with no valid `next` (default `/`)
 * @param {string}   title       the window's title (default "Sign in")
 * @param {Array}    fields      the form's fields (default a password)
 * @param {string}   okLabel     the button (default "Sign in")
 * @param {Object}   footer      `{ text, link, href?, onPress? }`
 * @param {string}   picture     the host's own picture for the ground, a URL; without it, the dots
 * @param {string}   className
 */
export default function SignInPage({ connection, allow = [], fallback = '/', title = 'Sign in', fields = PASSWORD, okLabel = 'Sign in', footer, picture, className = '' }) {
  const phone = useMobile()
  const [vals, setVals] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setError('')
    try {
      await connection.signIn(Object.fromEntries(fields.map((f) => [f.id, vals[f.id] ?? ''])))
      const next = new URLSearchParams(location.search).get('next')
      location.assign(safeNext(next, allow, fallback))
    } catch (err) { setError(err?.message ?? String(err)) } finally { setBusy(false) }
  }
  return (
    <main className={`relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-surface-sunken p-6 ${className}`.trim()} data-page="sign-in" data-density={phone ? 'phone' : undefined}>
      {picture
        ? <img src={picture} alt="" className="absolute inset-0 -z-1 size-full object-cover opacity-40" />
        : <div aria-hidden className="absolute inset-0 -z-1 bg-[radial-gradient(circle,var(--kol-oq-16)_1px,transparent_1px)] bg-size-[16px_16px]" />}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-1 shadow-[inset_0_0_160px_rgb(0_0_0/0.5)]" />
      <ModalShell title={title} width="min(360px, 100%)"
        footer={<Button variant="accent" type="submit" form="kol-sign-in-page" disabled={busy}>{okLabel}</Button>}>
        <form id="kol-sign-in-page" onSubmit={submit} className="flex flex-col gap-2 px-4 pb-4">
          {fields.map((f, i) => (
            <Input size="sm" key={f.id} aria-label={f.placeholder} placeholder={f.placeholder} type={f.type ?? 'text'}
              autoComplete={f.autoComplete} autoFocus={i === 0} value={vals[f.id] ?? ''}
              onChange={(e) => setVals((o) => ({ ...o, [f.id]: e.target.value }))} />
          ))}
          {error && <p className="kol-ui-help text-ui-error" role="alert">{error}</p>}
          {footer && (
            <p className="kol-ui-help text-oq-64">
              {footer.text} <a href={footer.href ?? '#'} onClick={(e) => { if (footer.onPress) { e.preventDefault(); footer.onPress() } }} className="text-emphasis underline">{footer.link}</a>
            </p>
          )}
        </form>
      </ModalShell>
    </main>
  )
}
