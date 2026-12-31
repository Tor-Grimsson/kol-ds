# SignInProtocol-fxr → kol-fxr

**Filed:** 2026-12-15 → **kol-fxr**
**Entry:** `~/dev/projects/kol-fxr/lobby/inbox/SignInProtocol-fxr.md`
**Ledger:** `~/dev/projects/kol-fxr/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🔵 `filed` 2026-12-15

## Why it went there
SignInProtocol (kol-ds-ui, closed 2026-12-15) shipped the shared sign-in; kol-fxr still wires its own.

## What stays here
Nothing.

**Remainder here:** none until it returns

## ✅ RETURNED — 2026-12-15 · kol-shell@0.169.0

Bumped to kol-shell 0.169.0 and kol-media-client 0.8.0. fxr's account is one AccountConnection, src/editor/library/connection.js: session(), signIn(values) (with an invite it creates the account), signOut() and signInUrl() ('/?signin'). App.jsx reads it with useSession, refreshed on every library session change, and hands the editor its account; the Sign in window signs in and up through it; both Sign out presses go through it. Sign out waits for the server: a 500 or offline keeps the session and says so, a 200 or a 401 signs out (measured against the local API). A 401 to any signed-in request is a lapse: the session ends here and the sign-in window opens over the screen, never a page change, since useSession's lapse() would navigate away from unsaved work. fxr has no ?next= and asked no password in a prompt, so safeNext and the modal.prompt item needed nothing. Docs: 03-files-and-accounts/04-the-account.md.

**Remainder here:** none
