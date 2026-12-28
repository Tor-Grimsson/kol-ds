# @kolkrabbi/kol-pulse

## 0.3.1: 2026-12-28

- The name in large letters is on the load screen only, for a second at least; a key or a click ends it. `--once` prints without it.

## 0.3.0: 2026-12-28

- Seven screens: overview, traffic, audience, apps, deploys, studio and live, with charts, a heatmap, a year calendar and a world map. Keys and clicks for the period, the comparison, the number, filters, find, zoom and colours.
- `--view`, `--range`, `--app` and `NO_COLOR`.
- The feed is asked for a view (`?view=`). An older feed still draws its one screen.
- Breaking: `loadHistory` and `saveHistory` are `loadSettings` and `saveSettings`, and `load` and `save` of `pulse()` hold the settings, not readings. The readings kept in `~/.cache/kol-pulse/` are no longer read.

## 0.2.0: 2026-12-28

- `./program`: the dashboard as a program (`pulse`), with its `KEYS` and `FLAGS`, for a terminal or a page. The command, its flags and what it prints are unchanged.
- `./draw` is an export. The screen it draws on is kol-terminal's.

## 0.1.0: 2026-12-21

- First release: `npx @kolkrabbi/kol-pulse`, the Node form of the dotfiles `pulse` (ticket KolPulse). `--url`, `--key`, `--name`, `--once`; q, r and Ctrl+C; the banner from kol-terminal; readings kept per host.
