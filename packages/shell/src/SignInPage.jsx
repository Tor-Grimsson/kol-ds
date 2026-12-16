import AccountForm from './AccountForm.jsx'
import { safeNext } from './connection.js'

/* taxonomy-ok: organism — a whole page around an AccountForm */

const PASSWORD = [{ id: 'password', placeholder: 'Password', type: 'password', autoComplete: 'current-password' }]

/**
 * SignInPage — A locked app's sign-in page. The whole screen on the app's ground, `AccountForm` in its middle. It reads
 * `?next=`, signs in through the connection, shows a failure in the form, and on success goes to `next` when
 * `safeNext` allows it, else to `fallback`. An open app uses `WindowSignIn` instead.
 *
 * @param {Object}   connection  the account connection (`signIn(values)`; see `connection.js`)
 * @param {string[]} allow       the origins `next` may return to, beside this page's own
 * @param {string}   fallback    where to go with no valid `next` (default `/`)
 * @param {string}   title       the form's eyebrow (default "Sign in")
 * @param {Array}    fields      the form's fields (default a password)
 * @param {string}   okLabel     the button (default "Sign in")
 * @param {Object}   footer      `{ text, link, href?, onPress? }`
 * @param {string}   className
 */
export default function SignInPage({ connection, allow = [], fallback = '/', title = 'Sign in', fields = PASSWORD, okLabel = 'Sign in', footer, className = '' }) {
  const submit = async (values) => {
    await connection.signIn(values)
    const next = new URLSearchParams(location.search).get('next')
    location.assign(safeNext(next, allow, fallback))
  }
  return (
    <main className={`min-h-dvh flex items-center justify-center p-6 bg-surface-primary ${className}`.trim()} data-page="sign-in">
      <AccountForm title={title} fields={fields} okLabel={okLabel} footer={footer} onSubmit={submit} />
    </main>
  )
}
