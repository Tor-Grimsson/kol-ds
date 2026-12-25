import { useState } from 'react'
import { Button, Input } from '@kolkrabbi/kol-component'

/* taxonomy-ok: molecule — Inputs + a Button */

/**
 * AccountForm — A form to sign in or up. A form to sign in, sign up or ask for an invite, drawn from data.
 *
 * The title, the fields, the line that links the other page, then the button, 360 wide. It has no ground of its own: put it
 * on a page, or on a floating box.
 *
 * @param {string}   title       the form's name ("Sign in", "Create account", "Request an invite")
 * @param {Array}    fields      `[{ id, placeholder, type?, autoComplete? }]`; the placeholder is the field's name
 * @param {string}   okLabel     the button
 * @param {Object}   [footer]    `{ text, link, href?, onPress? }`, "Don't have an account? Sign up"
 * @param {Function} onSubmit    `(values) => Promise`; a throw shows its `message` under the fields
 * @param {Function} [check]     `(values) => string | null`; a message stops the submit
 * @param {string}   [done]      a line shown after success ("Request sent."); the button is disabled
 * @param {string}   [className] extra classes
 */
export default function AccountForm({ title, fields = [], okLabel, footer, onSubmit, check, done, className = '' }) {
  const [vals, setVals] = useState(() => Object.fromEntries(fields.map((f) => [f.id, ''])))
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    const bad = check?.(vals)
    if (bad) { setError(bad); return }
    setBusy(true); setError('')
    try { await onSubmit?.(vals) } catch (err) { setError(err?.message ?? String(err)) } finally { setBusy(false) }
  }
  return (
    <form onSubmit={submit} aria-label={title} className={`flex flex-col gap-2 w-[360px] max-w-full ${className}`.trim()}>
      <span className="kol-ui-section text-body">{title}</span>
      {fields.map((f, i) => (
        <Input
          key={f.id}
          type={f.type ?? 'text'}
          autoComplete={f.autoComplete}
          autoFocus={i === 0}
          placeholder={f.placeholder}
          aria-label={f.placeholder}
          size="xs"
          value={vals[f.id]}
          onChange={(e) => setVals((v) => ({ ...v, [f.id]: e.target.value }))}
          className="w-full"
        />
      ))}
      {error && <p className="kol-ui-help text-ui-error">{error}</p>}
      {done && <p className="kol-ui-help text-emphasis">{done}</p>}
      {footer && (
        <p className="kol-ui-help text-meta mt-2">
          {footer.text} <a href={footer.href ?? '#'} onClick={(e) => { if (footer.onPress) { e.preventDefault(); footer.onPress() } }} className="text-emphasis underline">{footer.link}</a>
        </p>
      )}
      <Button type="submit" size="xs" className="self-start mt-4" disabled={busy || !!done}>{okLabel}</Button>
    </form>
  )
}
