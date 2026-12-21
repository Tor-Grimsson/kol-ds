# @kolkrabbi/kol-terminal

## 0.1.0 — 2026-12-21

- **First release.** The kolkrabbi.io terminal as a package. The core (`@kolkrabbi/kol-terminal/core`, plain JS, runs in node): `parseLine` with pipes, `&&` `||` `;`, `>` `>>`; `createShell` (programs, fallback, aliases, one AbortSignal per line); the filters echo, grep, head, tail, wc, sort, uniq, seq, sleep, true and false; `createFs` over mounts with `homeProvider` (1 MB a file, removed files to `.trash`); `createHistory` (never a secret or `login <x>`) and `complete`; `KEYMAP`, `keyFor` and `keyRows`, which take an extended table. The frame: `TerminalRail` (variants side, wide, full and overlay; Option+L, Option+F, Option+O; Ctrl+C, Ctrl+R, Tab, the line editor; questions; links only for http and https; a `renderApp` slot), `TerminalEditor`, and the events `toggleTerminal` and `runInTerminal`. Styles in `kol-terminal.css`, on KOL surface tokens. Moved from kol-website `apps/cli/src/shared/cli`.
