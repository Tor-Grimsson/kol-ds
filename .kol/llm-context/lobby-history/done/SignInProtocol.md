# SignInProtocol

**Staged:** 2026-12-15
**From:** kol-website
**About:** One sign-in protocol for every app KOL ships: a shared account connection, a full sign-in page and a written protocol, so no app wires its own.

## Why

There are three sign-ins today and none of them follow a rule:
- kol-website media `functions/signin.js`: hand-written HTML with system fonts and no KOL at all (the page record, brand and the private door redirect to). Media's own lock button uses `modal.prompt`.
- kol-atlas `apps/workspace/login/Login.jsx`: a local copy of `AccountForm`.
- kol-fxr `src/editor/app/WindowSignIn.jsx`: KOL `WindowSignIn` over its own account API (email and password, sign up, invite).

KOL ships the forms (`AccountForm`, `WindowSignIn`) but not the page, the account connection or the rules. Today's bug shows the cost: record's Sign out sent a cross-site DELETE, media's login route had no preflight answer, and record reloaded anyway, so the failure was invisible.

## Ask

1. **One account connection.** A single shape every app hands to its shell: `{ session(), signIn(values), signOut(), signInUrl(next) }`, with `session()` returning `{ signedIn, name?, email?, picture? }`. `kol-media-client` already exports `session`, `signIn`, `signOut` and `signInUrl`. Extend that shape so fxr's email accounts fit too (`signIn` takes the form's values, not just a password).
2. **`SignInPage`.** A full-screen page built on `AccountForm`, in the app's theme, for locked apps. It reads `?next=`, returns only to allowed origins (the host passes the list) and shows errors in the form. Media's `/signin` would render it, replacing the hand-written HTML.
3. **Which look when.** A locked app (record, Atlas) redirects to its `SignInPage`. An open app (media, fxr) opens `WindowSignIn`. No `modal.prompt` for passwords.
4. **Fixed behaviour.** Sign out awaits the server. If it fails, it says so in the UI and does not reload. Sign in returns to `next`. A session that lapses mid-use sends you through sign-in and back.
5. **Server checklist** in the protocol doc. Each app owns its passwords and sessions, but must pass: preflight (`OPTIONS`) answered on the login route for other-origin callers; credentialed CORS with exact origins; cookie `Secure; SameSite=None` on the shared domain; `next` checked against the allowlist; sign-out works from another origin.
6. **The protocol doc** in `docs/documentation/04-compositions/` (beside `16-app-anatomy.md`, which already covers `signIn` on the Hub), plus a showcase entry for `SignInPage`.

## Done when

- kol-shell (or the package that fits) ships `SignInPage` and the connection shape. kol-media-client matches it.
- The protocol doc lists the shape, the two looks, the behaviour and the server checklist.
- The receipt names the versions so kol-website can adopt them in media and record.

## Remainder at kol-website once shipped

Media's `/signin` renders `SignInPage` and `functions/signin.js` is retired. Media's lock button opens `WindowSignIn`. Record's Sign out goes through the connection. Atlas and fxr get their own tickets from kol-ds-ui.

## Resolution — 🟢 closed 2026-12-15

**kol-shell 0.169.0, kol-media-client 0.8.0.** The protocol: `docs/documentation/04-compositions/31-sign-in.md` (the shape, the two looks, the behaviour, the server checklist).

- `AccountConnection` (`{ session(), signIn(values), signOut(), signInUrl(next) }`, `session()` → `{ signedIn, name?, email?, picture? }`), written once in `packages/shell/src/connection.js`.
- `safeNext(next, allow, fallback = '/')`: a same-origin path, or a URL on this origin or one in `allow`; anything else the fallback.
- `useSession(connection)` → `{ session, error, signIn, signOut, lapse, refresh }`. `signOut` awaits the server; on failure it sets `error`, keeps the session and does not reload. `lapse()` goes to `connection.signInUrl(location.href)` and back.
- `SignInPage`: full screen, `AccountForm` (column) in the app's theme; props `connection`, `allow`, `fallback`, `title`, `fields`, `okLabel`, `footer` (default one password field). Reads `?next=`, errors in the form, then `safeNext`.
- kol-media-client: `signIn` takes the form's values (`{ password, email? }`; a bare string still a password); `signOut()` throws `HTTP <status>` on a failed answer.
- Showcase: `SignInPage` with a fake connection.

Still open here: `AppHub` asks for the library sync password with `modal.prompt`, against the new rule; its own fix. Atlas and fxr get their tickets from here.
