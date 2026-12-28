# Plan — pulse.kolkrabbi.io landing: "Three hearts, nine brains"

**Raised:** 2026-12-21, user: "very lazy site, its not at all profession … no hierarcgy", "have a fucking concept or some narrative", "also 9 brains, which is a much more 'metric tracking' angle. also umami is free of charge? maybe link to kolds?", "u shall plam /p and research", "and the style? full width use any kol-ds? /p think about thigs".
**Status:** DRAFT — 2026-12-21. The canvas banner (pulse plan 2.2 follow-up) is built locally, unpushed; everything below is unbuilt.
**Moved here:** 2026-12-28 from kol-website, with the app. Paths to `docs/operations/` are kol-website's; the page's doc is `docs/documentation/09-apps/08-pulse/01-pulse.md` here. The terminal picture (2.4) is `TerminalWindow` since then.
**Shape:** W › phase › list.
**Laws carried:** Tailwind first; KOL components for every standard part (this lifts the 2026-12-13 "colour tokens and text styles only" line that apps/pulse copied from the cli, on his ask 2026-12-21); custom only for what KOL has no part for (the canvas octopus, the beat line, the terminal frame); every number on the page comes from the live feed; new copy only on his yes (/tone-of-voice first); never delete (retire to `_local/retired/`); no middots.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; the beat closes on a recording.

## Research (2026-12-21)
- **The octopus.** Three hearts: two pump blood through the gills, one through the body; the blood is blue (copper, hemocyanin). "Nine brains" is the common name for a central brain plus a nerve cluster (ganglion) in each of the eight arms. About two thirds of its ~500 million neurons are in the arms, so each arm tastes, decides and reacts on its own. "Nine brains" is a simplification, since all nine are wired together, so the copy says it the way people know it and doesn't overclaim. Sources: [NHM](https://www.nhm.ac.uk/discover/octopuses-keep-surprising-us-here-are-eight-examples-how.html), [Notre Dame](https://sites.nd.edu/biomechanics-in-the-wild/2021/04/07/nine-brains-are-better-than-one-an-octopus-nervous-system/), [A-Z Animals](https://a-z-animals.com/animals/octopus/how-many-brains-does-an-octopus-have/).
- **The fit.** The studio's feed carries exactly 8 sites (measured 2026-12-21: `apps` length 8). Eight arms are eight sites, and the central brain is pulse.
- **Umami.** It's open source and free to self-host. The studio's runs on Vercel (`kol-umami.vercel.app`) with its data in Neon, at $0 a month (`docs/operations/02-infrastructure/02-integrations.md`). Umami Cloud also has a free Hobby plan (the event limit differs by source, 10K or 100K a month), with paid plans from $20. A client can be added to the studio's own Umami at no cost. Sources: [Umami Cloud FAQ](https://docs.umami.is/docs/cloud/faq), [DreamHost](https://www.dreamhost.com/guides/umami/analytics-bill-vs-umami-server/).
- **CLI landing pages.** Evil Martians' study of 100 devtool pages found the strongest keep the message plain, with no hype. CLI pages put the install command with a copy button at the top and a real terminal as the hero picture (Devin CLI, Entelligence CLI, Warp). Sources: [Evil Martians](https://evilmartians.com/chronicles/we-studied-100-devtool-landing-pages-here-is-what-actually-works-in-2025), [SaaSFrame Devin CLI](https://www.saasframe.io/examples/devin-cli-page), [Veza](https://www.vezadigital.com/post/best-devtool-website-design-examples).
- **KOL link.** The repo has no public address for the design system, so the footer links npm's `@kolkrabbi` page until there is one.

- **KOL has the parts.**
  - A landing section set in kol-component: `SectionHero` (full bleed), `SectionSplit` (text beside media, stacked under 901 px), `SectionText`, `SectionCta` (closing band), `SectionFaq`.
  - `LiveDot` ("a live count with its pulse", already breathing, still under reduced motion), `CodeBlock` (copy built in), `SectionHeader` (label with the rule).
  - The studio's one top bar `Navbar` and `Footer` in kol-framework/website.
  - kol-shell's `AppLanding` was checked and dropped: its hero takes only an image address, and its carousel is for screenshots, which pulse doesn't have.

## W0 — Style

### 0.1 — The system (TALK)
- **Full width.** Every section bleeds edge to edge. The words sit on the site's grid (12 columns, the website's gutters), and the pictures (the octopus, the beat line, the terminal) run to the edges. No 1120 px box.
- **One of the studio's pages.** kol-framework's `Navbar` and `Footer`, the same as kolkrabbi.io, so pulse reads as Kolkrabbi's and not as a one-off.
- **Dark only.** It's a monitor. Pin `data-theme="dark"`, drop the system switch, and the Navbar shows no theme toggle.
- **KOL parts by section:**
  - the fold is `SectionHero`, with the canvas octopus as its media layer;
  - each heart is a `SectionSplit` (the words on one side, the live number or beat on the other, alternating sides);
  - the heart 2 count is `LiveDot`;
  - section labels are `SectionHeader`;
  - the command is a `CodeBlock`;
  - the client steps and the close are a `SectionCta`.
- **Type.** KOL's roles only: the headline uses the display role, section words use `SectionText` sizes, numbers are in mono. No hand-set px sizes.
- **Colour.** KOL greys and ink. The monitor green is `--kol-palette-green`, used only on the beat line and `LiveDot`, and blue only on the octopus.
- **New CSS.** Only what Tailwind can't express (canvas sizing, none expected).
- Acceptance: he says yes. After the build, `grep` finds no px font sizes in `apps/pulse/src`, and every section root is a KOL Section component or the custom three (octopus, beat line, terminal).

## W1 — The story

### 1.1 — Copy (TALK)
- Headline: "An octopus has three hearts. So does a website."
- The heart lines: "Visitors today, and this week against the last." / "Who is on the site right now." / "Every deploy, as it lands."
- The brains line: "And nine brains: one in the middle, one in each arm. Each of our eight sites thinks for itself; pulse is the one in the middle."
- The Umami line: "Tracked with Umami: open source, self-hosted, no bill and nothing sold."
- Existing lines kept word for word where they fit.
- Acceptance: he says yes to each line. /tone-of-voice review report attached.

### 1.2 — Page order and hierarchy
- Sections, in order:
  1. fold (headline, octopus, install line, ECG line)
  2. heart 1
  3. heart 2
  4. heart 3
  5. nine brains
  6. Umami
  7. the terminal window
  8. your own octopus (client steps)
  9. footer (npm, metric, cli, KOL)
- Type and colour as 0.1.
- Acceptance: at 1440 x 900 and at 390 x 844, the fold holds the headline, the octopus and the command (all three get a bounding box above y = viewport height). Exactly 9 sections in that order, and `scrollWidth` equals the viewport width.

## W2 — The live parts

### 2.1 — Three hearts
- Heart 1: today's number large, with the week, the week before and the change.
- Heart 2: the live count, with one beat per person, and a flat line labelled as such at 0.
- Heart 3: the last deploys as a beat strip, one beat per deploy, with the app and its age.
- Acceptance: every number shown equals the same field in the feed read on the page (a script compares them). The live beat count equals `live`.

### 2.2 — Nine brains
- The canvas octopus with eight arm labels, one per site in `apps`, each with this week's visitors. An arm's ink weight follows its share. pulse sits at the centre.
- Hovering an arm, or tapping it on a phone, lights it.
- Acceptance: 8 labels, each name and count equal to the feed. Lighting an arm changes only that arm's pixels (canvas diff).

### 2.3 — The beat
- The ECG line spikes only when the feed is read (every 30 s). It draws the readings this browser has kept. With reduced motion it's a still line.
- Acceptance: on a 70 s recording, spikes happen within 1 s of each feed request and at no other time. With reduced motion, zero animation frames.

### 2.4 — Terminal window and client steps
- The live frame sits in a window with a title bar ("pulse — metric.kolkrabbi.io"), and the command appears again under it.
- The client steps are three numbered ones (write, get a key, run with `--key`), built from the existing key paragraph.
- Acceptance: the frame's numbers equal the feed. The steps' text contains the existing sentences word for word.

## W3 — Ship

### 3.1 — Live
- Push, Vercel deploys `kol-pulse`. Update `docs/documentation/09-pulse/01-landing.md` in the same change.
- Acceptance: `curl https://pulse.kolkrabbi.io` gives 200, no console errors on the live page, and the plan's closing look: one pass at 1440 and 390, plus a recording of the beat.
