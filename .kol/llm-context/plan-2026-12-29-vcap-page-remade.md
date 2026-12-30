# Plan: vcap's page, remade as it was and improved

**Raised:** 2026-12-29, his look at `localhost:5198` beside the old `vcap.kolkrabbi.io`. Points verbatim: "is this page a joke?", "did you even look at the page before you 'redesigned it'", "just build it like it looked before, at least then its not absolutely fucking broken", "you can use tg-rot-mono and classic color theme? and our table and components that fit, what doesnt fit we inline, it doesnt go to ds", "we can use our snippet with copy button", "somewhere we could use terminal to show the chrome terminal, how vcap looks?", "so basically remake and improve". Then: "stop asking stupid questions", "are you asking about our terminal window to show vcap in chrome? I literally told you to do it".
**Status:** Built 2026-12-29, all ten phases, looked at beside the old page at 1440 wide. Open: his look.
**Shape:** W › phase › list.
**Laws carried:** the old page is the design, measured from its CSS, never by eye. Every word of the page stays as written. Tailwind first; what KOL has no part for is written in `apps/vcap` and does not go to KOL. Nothing is deleted; what leaves goes to `_local/retired/`. No new package, no publish.
**How a phase closes:** on its measurable acceptance line. One browser look when the plan closes, the new page beside the old one at 1440 wide, in dark. One picture for him in `_local/screenshots/`.

## What is where

| Thing | Where |
|---|---|
| The old page, the design | live at `vcap.kolkrabbi.io`; source in `_local/retired/420-vcap-repo-local/retired/001-old-pages/web/src/` (`pages/index.astro`, `layouts/Default.astro`, `styles/globals.css`) |
| The page now, to be replaced | `apps/vcap/src/App.jsx`, `apps/vcap/src/index.css` |
| The words | `apps/vcap/src/landingText.js`, `apps/vcap/src/reference/*.md` |
| What vcap prints in Chrome's console | `apps/vcap/extension/content-main.js`, `help()` and the ready line |
| The options page in the extension, remade with it (3.3) | `apps/vcap/options/` |

## W1: The page as it was

### 1.1 The frame

- A left rail and a content column, sizes from the old `globals.css`: the rail's width, the 760 content column, the line between them.
- The rail: the red dot, "vcap" and the version at the right; three groups with their small labels, Setup, Settings, Links; the open section marked by the red arrow as the page scrolls.
- Written in `apps/vcap/src/App.jsx` with Tailwind. KOL has no rail of this look, so it stays in the app.
- **Closes when:** at 1440 wide the rail's width, the column's width and its left edge are within 2 of the old page's, and scrolling to "quickstart" moves the arrow to it.

### 1.2 The sections

- The title "vcap" and the sentence, then a rule. Each section headed by a red dot and its name in red.
- "download": the outlined red button with `[download] vcap-<version>.zip`, and the line under it.
- "install" and "quickstart": numbered steps, `01` to `03` in red, a rule between steps.
- "source" and the other lists: each line starts with a dash, a rule between lines.
- "api": each call as a heading, its text set in from a line at the left.
- Step numbers, dash lines and set-in text are written in the app.
- **Closes when:** every section of the old page is on the new one in the same order with the same words, counted: 9 sections and the Links group, and a text compare of the two pages reads the same but for 3.1's link.

### 1.3 Under 768 wide

- The rail goes; the content is one column with 16 at the sides.
- **Closes when:** at 390 wide nothing scrolls sideways.

## W2: KOL's parts and look

### 2.1 Type and colour

- The face is TG Rot Mono, from kol-theme (`--kol-font-family-mono`), in place of JetBrains Mono. No font file is added.
- The colours are KOL's Classic theme, dark: its ground, text, dim text and lines in place of the old page's own greys.
- The red stays vcap's own, `#E74C3C`, set once in `apps/vcap/src/index.css`.
- **Closes when:** the computed font of the body is TG Rot Mono, `<html>` carries `data-theme-variant="classic"`, and no grey on the page is a hex value in the app's code.

### 2.2 Code with a copy button

- Every code block on the page is KOL's `CodeBlock`, with its copy button. The old page's red line at the left of a block is kept, set in the app.
- Inline code and keys are KOL's inline code and `Kbd`.
- **Closes when:** every block has a copy button, and pressing it on quickstart's block puts `vcap.start('.dialog', { margin: 20, duration: 5000 })` on the clipboard.

### 2.3 The options as a table

- The "options" section is KOL's `Table` with the four columns `reference/options.md` has: name, type, default, notes. The words are the file's.
- **Closes when:** the section is one `Table` with a row per option, 10 rows, as the file has.

## W3: Improved

### 3.1 The dead link

- The links to `github.com/Tor-Grimsson/kol-vcap` point at `apps/vcap` in the `kol-ds` repo, where vcap now lives.
- **Closes when:** no link on the page names `kol-vcap`.

### 3.2 vcap in Chrome's console

- His word, decided: a terminal window under the quickstart shows what he showed in his picture: the ready line, `vcap.help()` typed, and what it prints.
- It is KOL's `TerminalWindow` from kol-terminal with a small program in the app that prints those lines. The lines are read from the extension's own `help()`, so the page cannot drift from the extension.
- It shows; it does not record. A page cannot run the extension.
- **Closes when:** the window's text equals the lines `help()` logs, line for line.

### 3.3 The options page in the extension

- The page the extension opens under Extension options is the same page: the same rail, type, colours, sections and parts as W1 and W2, built from the same files, so the two cannot drift.
- It adds what a live extension can do and the site cannot: the defaults form, the hotkey, what this browser can record, and the history. These keep working as they do now.
- **Closes when:** `pnpm --filter vcap options` builds, and the built page's rail and section heads measure the same as the landing page's.

## W4: The look

### 4.1 Side by side

- The new page beside the old one at 1440 wide, in dark, measured and pictured; then the options page beside the landing page. What differs and is not in W2 or W3 is fixed.
- One picture for him: `_local/screenshots/1124-vcap-page.png`.
- `docs/documentation/09-apps/09-vcap/01-vcap.md` says what the page now is: Regions, Parts, Mobile.
- **Closes when:** the picture exists and every acceptance line above reads true.

## Not in this plan

- A picture at the top of the page. The old page had none, and it is built as it looked.
- The home screen icons through `/app-icon`.
- The first build on Vercel from `apps/vcap`.
