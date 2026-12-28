# @kolkrabbi/kol-pulse

A site's live visitors and deploys, as a dashboard in the terminal.

```sh
npx @kolkrabbi/kol-pulse
```

| Flag | Env | Default | Does |
|---|---|---|---|
| `--url` | `KOL_PULSE_URL` | `https://metric.kolkrabbi.io/api/pulse` | The feed |
| `--key` | `KOL_PULSE_KEY` | none | Sent as `Authorization: Bearer <key>`. What a key shows: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/07-pulse/01-overview.md). A refused key prints "that key is not valid" |
| `--name` | | the feed's host | The banner text, in TG Gullhamrar 8 with the hatch shadow |
| `--once` | | | Print one frame and exit (1 when the feed did not answer) |

Keys: `q` quits, `r` refreshes now. It refreshes every 30 s and redraws on resize. How it leaves the terminal: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/07-pulse/01-overview.md).

## What it shows

- The banner (when the window has the rows), the time, and `offline: …` in red when a fetch fails.
- Now: today, live, this week, and the change against the week before.
- Today and live as sparklines over every reading kept in `~/.cache/kol-pulse/<host>.json` (the last 500), so they grow across runs.
- This week's visitors per app as bars, biggest first.
- The last deploys, from 90 columns: a dot (green ready, red error or cancelled, yellow otherwise), project, source, age.

## The feed

`GET <url>` answers JSON:

```json
{ "at": 0, "today": 5, "live": 0, "week": { "visitors": 151, "before": 15 },
  "apps": [{ "id": "web", "label": "Website", "visitors": 118, "before": 10 }],
  "deploys": [{ "id": "d1", "project": "kol-website", "state": "READY", "created": 0, "source": "ws-1036" }] }
```

Node 18 or newer. What it depends on: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/07-pulse/01-overview.md).
