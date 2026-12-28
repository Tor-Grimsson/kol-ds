# @kolkrabbi/kol-pulse

A site's visitors and deploys, live in the terminal: seven screens, with the period, the comparison and the filters on keys or a click.

```sh
npx @kolkrabbi/kol-pulse
```

| Flag | Env | Default | Does |
|---|---|---|---|
| `--view` | | `overview` | The screen it opens on: `overview`, `traffic`, `audience`, `apps`, `deploys`, `studio`, `live` |
| `--range` | | the last run's, `28d` at first | The period: `day`, `24h`, `7d`, `28d`, `91d`, `12mo`, `all` |
| `--app` | | every app | One app alone, by its id: `media` |
| `--url` | `KOL_PULSE_URL` | `https://metric.kolkrabbi.io/api/pulse` | The feed |
| `--key` | `KOL_PULSE_KEY` | none | Sent as `Authorization: Bearer <key>`. What a key shows: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/07-pulse/01-overview.md). A refused key prints "that key is not valid" |
| `--name` | | the feed's host | The banner text, in TG Gullhamrar 8 with the hatch shadow |
| `--once` | | | Print one frame and exit (1 when the feed did not answer) |

`NO_COLOR` turns the colours off.

## Screens

| Key | Screen | What it shows |
|---|---|---|
| `1` | Overview | six numbers and who is on now, the chart, the apps, the sources, the last deploys |
| `2` | Traffic | one number as a large chart, the period before behind it, and the visits by weekday and hour |
| `3` | Audience | pages, sources, places with a map, and devices |
| `4` | Apps | every app with its line, and the lit one's chart |
| `5` | Deploys | the last 30 days, a year of days, the list and the projects |
| `6` | Studio | code, storage and content. A key's feed does not have it |
| `7` | Live | the last 30 minutes, a bar a minute |

## Keys

| Key | Does |
|---|---|
| `Tab`, `Shift+Tab` | the next box and the one before |
| arrows, `PageUp`, `PageDown`, `Home`, `End` | along a list; left and right move a date on the chart, a number, or a box's tab |
| `Enter` | filters every screen by the lit row, or takes the filter off |
| `[` `]` | a box's tab |
| `t` `T` | the period |
| `v` `V` | the number the chart draws |
| `x` | the period before, a year earlier, or no comparison |
| `z` | the lit box on the whole screen |
| `/` | find in the lit list |
| `Esc` | one step back: the search, the zoom, then each filter |
| `c` | the terminal's own colours, one, or none |
| `n` `p` | the next screen and the one before |
| `r`, `?`, `q` | refresh, the keys, quit |

A click does what the key does. To select text in the terminal, hold Shift (Option in iTerm2). The screen on show is read again every 30 s, Studio only on `r`. The period, comparison, number and colours are kept in `~/.cache/kol-pulse/settings.json`. How it leaves the terminal: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/07-pulse/01-overview.md).

## The feed

`GET <url>?view=traffic&range=28d&compare=previous&metric=visitors&app=media&filter=country:US` answers that screen as JSON, with its `view` in it. `filter` may repeat: `path`, `referrer`, `country`, `region`, `city`, `browser`, `os`, `device`. What a feed cannot answer is a 400 with `{ "error": "…" }`, and Pulse shows it.

A feed that answers without a `view` is an older one, and Pulse draws one screen from it:

```json
{ "at": 0, "today": 5, "live": 0, "week": { "visitors": 151, "before": 15 },
  "apps": [{ "id": "web", "label": "Website", "visitors": 118, "before": 10 }],
  "deploys": [{ "id": "d1", "project": "kol-website", "state": "READY", "created": 0, "source": "ws-1036" }] }
```

Node 18 or newer. What it depends on: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/07-pulse/01-overview.md).
