# Plan: Pulse shows what the metric dashboard knows

**Raised:** 2026-12-28, the user, on a picture of Pulse in the showcase. His words:
- P1: "pulse needs a little TLC tho, its so simple"
- P2: "theres so much data that could be visualised, why is it just showing one screen and give literally no options?"
- P3: "just pull as much from metric dashboard as you can"

**Status:** W1 to W4 BUILT and published 2026-12-28: kol-pulse 0.3.0, kol-terminal 0.8.0. The feed is live, deployed on its own from the live version plus the feed's files (kol-website's other work was not included). Only the touched checks ran.
**Shape:** W › phase › list.
**Laws carried:** the program is written once and runs in a terminal and in `TerminalWindow`. An engine never depends on a UI package (ARCHITECTURE §3). Packages ship raw source (§4). A change to the feed only adds: Pulse 0.1 and 0.2 are on npm and read it. The repo's checks run once, last, on his yes (§11). No em dash, no middot.
**How a phase closes:** on its acceptance line. One look when the plan closes: the real terminal at 80 by 24 and 160 by 50, the page in light and dark at 1440 and 390.

## What was found

Every row was asked live on 2026-12-28, over the last 28 days unless it says otherwise. The dashboard is `~/dev/projects/kol-website/apps/metric`.

| On the dashboard | What came back | In Pulse |
|---|---|---|
| Six numbers, each against the period before | 244 visitors, 296 visits, 547 pageviews, bounce, visit time, views per visit | Overview, Traffic |
| Chart by hour, day, week or month | since March 2026, 10 months | Overview, Traffic |
| Weekday by hour | a full 7 by 24 grid | Traffic |
| Realtime, the last 30 minutes | views, pages, countries, referrers, events | Live |
| Pages: top, entry, exit | 188, 116 and 118 rows, with bounce and time on page | Audience |
| Sources: channels, referrers, campaigns | 3 channels, 9 referrers; campaigns not asked | Audience |
| Places: countries, regions, cities, map | 14, 25 and 34 rows | Audience |
| Devices: browser, system, device | 7, 6 and 4 rows | Audience |
| Language and screen size | 3 and 141 rows; the dashboard does not draw them | Audience |
| Apps | 9 addresses, 8 apps, each against the week before | Apps |
| Deploys | 170 in a year: 161 ready, 5 failed, 4 cancelled; build time, project, source | Deploys |
| Code | 515,817 lines, 834 commits, 511 components, 102 routes, 11 repos (measured by hand 2026-11-03) | Studio |
| Storage | 54 GB in 10,943 files over 4 stores, by folder; takes 5 seconds | Studio |
| Content | 803 Sanity documents, 9 posts, 26 projects | Studio |
| Goals, properties, funnels | no events in 28 days | not now, W5 |

- The dashboard already draws bars, a heatmap, a year calendar, a braille chart, a small trend line and a world map in characters: `src/dashboard/ascii.jsx`, for its Terminal themes. The arithmetic moves; the React around it does not.
- **Much of the traffic looks automated.** 123 of the 244 visitors are in Santa Clara and 124 have Chinese as their language. Whether they are the same visitors was not checked. Pulse shows them as they are, as the dashboard does.

## The screens

| Key | Screen | What it holds |
|---|---|---|
| `1` | Overview | the banner, the six numbers, the chart, the top apps, the top sources, the last deploys |
| `2` | Traffic | one number as a large chart with the period before behind it, and the weekday by hour grid |
| `3` | Audience | Pages, Sources, Places and Devices as four lists; the map in Places |
| `4` | Apps | every app: visitors, change, its own trend line. Enter filters every screen to it |
| `5` | Deploys | a year of days, average build time, failures, by project, and the list |
| `6` | Studio | code, storage and content |
| `7` | Live | the last 30 minutes: a bar a minute, the pages and places on now |

| Key | Does |
|---|---|
| `Tab`, arrows, Enter | move between the boxes, along a list, and into a row: a row filters every screen, as on the dashboard |
| `[` and `]` | the tab in a box: top, entry and exit pages; countries, regions and cities |
| `t` | the period: today, 24 hours, 7, 28 and 91 days, 12 months, all time |
| `v` | the number the chart draws: visitors, visits, pageviews, bounce, visit time, views per visit |
| `x` | the comparison: the period before, a year earlier, off |
| `z` | the lit box takes the whole screen |
| `/` | filter a list by typing |
| `Esc` | one step back: the typing, the zoom, then the filter |
| `c` | the colours |
| `?` | the keys |
| `r`, `q` | refresh, quit, as now |

Everything a key does, a click does too.

## W1: The feed (kol-website, `apps/metric/api/pulse.js`)

### 1.1: One view for each screen (P3)
- `?view=overview|traffic|audience|apps|deploys|studio|live`, with `range`, `compare`, `metric`, `app` and `filter`. Without `view` it answers what it answers today.
- `app` is an id from the list and `filter` a name from a fixed list; nothing a caller types becomes an address.
- The reading comes from the same questions the dashboard asks, kept 60 seconds, storage 15 minutes.
- **Acceptance:** the answer without `view` has the same keys as before; each view's totals equal the dashboard's for the same dates; an unknown view, range or filter answers 400.

### 1.2: A client sees their own sites only
- With a key, every question carries that client's address filter, and `app` must be one of theirs.
- `studio` answers 403 with a key. `live` is built from questions that take an address filter, since whether realtime takes one is not known.
- Upload names and folder names stay out of the public answer. The Studio screen shows each store's size and count.
- **Acceptance:** a test with two clients reads every view and finds no number, app, page or project of the other.

## W2: The drawing (`packages/pulse`)

### 2.1: The charts
- Braille line chart with axes and a second line behind, bars, heatmap, year calendar, trend line and world map, as plain functions that answer cells.
- Taken from `ascii.jsx`, with no React and no browser.
- **Acceptance:** each has a check on fixed numbers; none draws outside its box at any width from 20 to 200.

### 2.2: The frame around the screens
- A tab row, a line saying the period, the app and the filters, and a key row at the foot. The banner stands on Overview only.
- Boxes stack on a narrow window and drop from the least important up on a short one.
- **Acceptance:** at 80 by 24 every screen shows its first box whole; no line is wider than the window at 60, 80, 120 and 200 columns.

## W3: The screens and their keys (P1, P2)

### 3.1: The seven screens
- Each asks for its own view when it is opened, keeps the answer, and reads again every 30 seconds while it is the one on show. Studio reads once and on `r`.
- **Acceptance:** each screen draws from the live feed; an empty list and a failed read each have a line saying so, and the last reading stays up.

### 3.2: The options
- The keys above, plus the click for each. Period, comparison, number and colours are kept between runs.
- `--view`, `--range` and `--app` open it where asked; `--once` prints that screen.
- **Acceptance:** a test presses every key on every screen without an error; Esc always gets back to where it started.

### 3.3: Colours
- Three sets: the terminal's own, one colour, and none. `NO_COLOR` is obeyed.
- **Acceptance:** with no colour, every chart still reads: the comparison line and the bars differ in character.

## W4: The pages and the docs

### 4.1: Where it shows
- The showcase's Pulse page and pulse.kolkrabbi.io run it with no change to the window. Their key tables come from the program's list.
- On a phone the tab row and the key row are tapped.
- **Acceptance:** every screen opens by a tap at 390.

### 4.2: Docs and release
- The product docs, the README and the feed's page in kol-website. Pulse 0.3.0.
- The feed goes live before the package is published; until it does, Pulse says the feed is older and shows Overview.
- **Acceptance:** Pulse 0.2.0 still runs against the new feed, and 0.3.0 against the old one.

## W5: Goals and funnels: PARKED, no events are being recorded, so every box would be empty

## Order

W1 and W2 side by side, then W3, then W4.
