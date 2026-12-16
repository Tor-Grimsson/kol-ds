import { useCallback, useEffect, useState } from 'react'

/**
 * The account connection: the one shape every app hands its shell for sign-in. The protocol is
 * `docs/documentation/04-compositions/31-sign-in.md`. kol-media-client's client is one.
 *
 * @typedef {Object} AccountSession
 * @property {boolean} signedIn
 * @property {string}  [name]
 * @property {string}  [email]
 * @property {string}  [picture]
 *
 * @typedef {Object} AccountConnection
 * @property {() => Promise<AccountSession>} session       who is signed in; signed out is an answer, not a throw
 * @property {(values: Object) => Promise<*>} signIn        the form's values (`{ password }`, `{ email, password }`); a throw's `message` shows in the form
 * @property {() => Promise<*>} signOut                      awaits the server; throws when the server did not sign out
 * @property {(next?: string) => string} signInUrl           the app's sign-in page, returning to `next`
 */

const originOf = (u) => { try { return new URL(u).origin } catch { return null } }

/**
 * safeNext — where a sign-in may send you. `next` comes back only when it is a same-origin path (`/x`, never `//x`)
 * or a URL whose origin is this page's or one in `allow`; anything else is `fallback`.
 *
 * @param {string}   next      the `?next=` the page was opened with
 * @param {string[]} allow     the origins the host trusts (`https://record.kolkrabbi.io`)
 * @param {string}   fallback  where to go without a valid `next` (default `/`)
 * @returns {string}
 */
export function safeNext(next, allow = [], fallback = '/') {
  if (typeof next !== 'string' || !next) return fallback
  if (next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\')) return next
  const origin = originOf(next)
  if (!origin || origin === 'null') return fallback
  const here = typeof location === 'undefined' ? null : location.origin
  return origin === here || allow.map(originOf).includes(origin) ? next : fallback
}

/**
 * useSession — the sign-in behaviour over an account connection, so no app wires its own. `session` is null until the
 * first read answers. `signIn(values)` throws for the form to show. `signOut()` awaits the server: on failure it sets
 * `error` for the UI to show, keeps the session and answers false, and the app does not reload. `lapse()` sends the
 * page through the app's sign-in and back here; call it when a request answers signed out.
 *
 * @param {AccountConnection} connection
 * @returns {{ session: AccountSession|null, error: string, signIn: Function, signOut: () => Promise<boolean>, lapse: Function, refresh: Function }}
 */
export function useSession(connection) {
  const [session, setSession] = useState(null)
  const [error, setError] = useState('')
  const refresh = useCallback(async () => {
    const s = await connection.session()
    setSession(s)
    return s
  }, [connection])
  useEffect(() => { refresh().catch(() => setSession({ signedIn: false })) }, [refresh])
  const signIn = useCallback(async (values) => {
    await connection.signIn(values)
    setError('')
    return refresh()
  }, [connection, refresh])
  const signOut = useCallback(async () => {
    setError('')
    try {
      await connection.signOut()
      setSession({ signedIn: false })
      return true
    } catch (err) {
      setError(err?.message ?? String(err))
      return false
    }
  }, [connection])
  const lapse = useCallback(() => { location.assign(connection.signInUrl(location.href)) }, [connection])
  return { session, error, signIn, signOut, lapse, refresh }
}
