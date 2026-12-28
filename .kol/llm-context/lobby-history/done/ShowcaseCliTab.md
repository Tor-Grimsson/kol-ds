# ShowcaseCliTab — A CLI tab in the showcase for the things made for a shell

**Staged:** 2026-12-27, by the user in a kol-ds-ui session. Not for that session: a later one, on his word.

---

## The ask

The user, 2026-12-27: "something for a future session is to add cli tab to showcase and there have a space for both pulse.kolkrabbi.io which is in website and a version of the database viewer we made, both made for shells? not this session though".

1. A CLI tab in the new showcase (`apps/showcase`), beside its other tabs.
2. A place in it for pulse (pulse.kolkrabbi.io, which lives in the kol-website repo).
3. A place in it for a shell version of the database viewer (kol-database).

## Open, to settle when it is taken up

- Whether pulse moves into this repo, is drawn from a package, or is shown from kol-website.
- What the shell version of the database viewer is built from: kol-terminal's TUI parts are the likely base.
- How the tab relates to the Terminal page added 2026-12-27 (Components, Organisms, Terminal).

## Definition of done

- [x] The showcase has a CLI tab.
- [x] Pulse has a place in it.
- [x] A shell database viewer has a place in it.

## ✅ RESOLUTION: 2026-12-28

The showcase has a CLI tab with Pulse and Database, each running in `TerminalWindow`. Pulse's site moved here from kol-website (`apps/pulse`). The shell database viewer is `@kolkrabbi/kol-database-cli` 0.1.0; with kol-terminal 0.7.0, kol-pulse 0.2.0 and kol-database 0.3.0.
