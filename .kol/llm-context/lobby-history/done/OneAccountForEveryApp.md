# The sign-in law names the one account server every app uses

**Staged:** 2026-12-31 · from a kol-vdr session (`~/dev/projects/_incoming/kol-v1dr`)
**Change:** docs only: one section in one doc

---

## The problem, in one case

`docs/documentation/04-compositions/31-sign-in.md` says "Each app still owns its passwords and sessions on its own server". Since 2026-12-31 that is not so for kol-vdr: it signs in with the fxr account. kol-monitor and kol-chess have tickets to do the same, on the user's word. An agent that reads the law today builds another table of passwords.

kol-vdr's server, `kol-vdr-api` (`~/dev/projects/_incoming/kol-v1dr/api/`), is the pattern. It has no users: a Worker service binding, `[[services]] binding = "ACCOUNTS" service = "kol-fxr-api"`, passes `POST /api/auth/signin`, `POST /api/auth/signout` and `GET`/`PATCH /api/me` on unchanged, and each other request asks `/api/me` whose token it is. As the call is from server to server, fxr's `ALLOWED_ORIGINS` does not change. Its D1 holds only the app's own rows, by `user_id`.

## The fix

Change that sentence and add a section on the server side: accounts are `kol-fxr-api`'s, an app has its own Worker and its own D1 (`kol-<app>-api`, `kol-<app>`), and reaches the accounts over the binding. Name the parts kol-vdr uses as the example: `HomeRail`'s `account` and `accountMenu`, `WindowSignIn`, and `SettingsAccount invites={false}` in `HubSettingsRail`'s `account`. Its app side is `src/app/account.js` and `src/app/cloud.js`. Locked apps with their own password (record, Atlas, media) stay as they are.

## Rejected alternative

One database for every app: the estate's rule is one D1 for each app, and the limits are for each database.

## Definition of done

- [ ] 31-sign-in.md says where accounts live and how an app reaches them
- [ ] The sentence that each app owns its passwords is gone or narrowed to the locked apps

## ✅ RESOLUTION: 2026-12-31

Written, docs only, no release (kol-fxr plan 126 2.3). `docs/documentation/04-compositions/31-sign-in.md`: the sentence that each app owns its passwords is narrowed to the locked apps, and the section Where accounts live says the accounts are `kol-fxr-api`'s, reached over a service binding, with kol-vdr as the example.
