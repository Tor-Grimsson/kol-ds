# kol-design-system — Architecture

Load-bearing decisions and constraints. "We chose this deliberately and it has downstream consequences." Do not revisit without explicit reason.

---

## §1 — One repo, three hats; internal-vs-external is the seam

This repo **maintains**, **hosts**, and **showcases** the KOL design system. The trick that keeps the hats from fighting is the internal/external seam:

- **Internal (maintenance + showcase):** a pnpm workspace. Packages depend on each other via `workspace:*`; the showcase consumes them via `workspace:*`. Linking here is correct and fast.
- **External (consumers):** packages are **published + versioned** to npm. Consumers `npm install @kolkrabbi/kol-*`. **No linking, no symlinks, no `workspace:*` ever reaches a consumer.**

"No linking for fresh installs" and "workspace internally" are not in conflict — they are external vs internal.

**Do not** introduce a path/symlink shortcut that lets a consumer bypass the published version.

## §2 — This repo is the source of truth

The `@kolkrabbi/kol-*` packages here are canonical. The older copies in `kol-monorepo` are downstream and migrate onto the published versions. When package code changes, it changes **here** first.

**Amended 2026-10-28 (user ruling, against "this repo is the source of truth" above, for one package):** the
Kolkrabbi BRAND is kol-website's — *"website/apps/brand owns kolkrabbi brand as a source of truth yes? … the only thing
about kolkrabbi I want DS to own is the fucking identity system, and its just because the favicons have a system that
needs to be reviewed as a set"*. `@kolkrabbi/kol-brand` was published from here as a mirror of kol-website's brand app,
and the identity system (every mark, wordmark, lockup, favicon and home-screen tile) lived in `kol-icons` `identity/<id>/`.

**Amended 2026-12-05 (user rulings, against the 10-28 amendment above: *"we dont need letter layouts, brand guide sets styleguide
set and all that. I'd much rather give that to its own repo"*, *"kol brand and kol-ds are seperate"*, *"we could also use the
opertunity and remove identity to kol-branding?"*):** this repo holds **the bases**, nothing of any brand. **kol-branding owns and
publishes the brand side** under the same npm names, so no consumer edits an import: `@kolkrabbi/kol-styleguide`,
`@kolkrabbi/kol-brand-template`, `@kolkrabbi/kol-brand`, `@kolkrabbi/kol-print`, `@kolkrabbi/kol-deck`, `@kolkrabbi/kol-resume`, and
`@kolkrabbi/kol-identity` (the identity marks, moved out of kol-icons byte for byte, with `IconIdentity`). **kol-website owns the
foundry system** (its own copy in `apps/web/src/components/foundry/`; `@kolkrabbi/kol-foundry` is deprecated on npm naming it).
The old showcase's unpublished copy of kol-styleguide's ten Specimen components left with it (2026-12-28). **A base takes a mark as a slot and never fetches one** (`mark`: `RailSwitcher
mark`, `mark.icon` as a node, `ShellLayout siteMark` and `mark`, `PortalFooter mark`; a rail or nav draws its items' icon names through AppHub's `iconComponent`): the system holds no app's mark, and an
app passes its own from kol-identity, never from a package's dependency. **Dropped 2026-12-05, not windowed:** kol-icons'
identity set (0.81.0) and the bases' by-name mark reads, with kol-workshop's kol-brand dependency (0.52.0); the retirement
ledger's section The identity marks leave for kol-branding says what left.

## §3 — Twelve UI packages + a clients tier

`theme` (CSS only) ← `loader` (Icon) ← `component` (atoms→organisms) ← `framework` (app shell). Cross-package imports use the `@kolkrabbi/*` specifier; **within** a package, imports stay relative file-to-file. The split was derived from the recent single-app source (`_kol-labs-single-init-state`), re-packaged into the monorepo's published topology.

**Fifth UI package — `kol-workshop` (added 2026-07-09):** the docs/workshop *system* lifted from the monorepo `apps/web` — a handrolled markdown engine (no remark/gray-matter/fuse.js), search, a tag system (incl. a d3 tag graph), and the docs shell. It sits **above** the other four (consumes `theme` + `icons` + `component` + `framework`); its **pure engine is React-free** and **content is injected by the consumer** (the package never globs docs itself — no baked-in Vite `import.meta.glob`). This **supersedes the earlier "four packages (fixed)" constraint** — deliberately, to avoid bloating `framework` with a markdown parser + d3. Lifted in phases; ships once the KOL-conformance sweep (Button / Icon-v1 / no text-transform / chrome CSS → theme) is complete.

**Sixth UI package — `kol-dashboards` (added 2026-07-09):** the dashboards/analytics system — hand-rolled SVG charts (**no d3**), the card family, a responsive dashboard grid, and the `MetricsDashboard` apparatus — **lifted out of `component`** into its own package. Trigger was **not** dep weight (it carries none): it's a shared capability with **multiple consumers** (every repo with a metrics/analytics view) that must **version on its own cadence**, independent of the core UI atoms. Sits above `theme`/`icons`/`component`; data is **consumer-injected** (never fetches). CSS stays in `kol-theme` (`kol-components-dashboards.css`). This **supersedes the earlier five-package count.** **Do not** fold dashboards back into `component`.

**`kol-chess` ended (added 2026-07-09, last 0.23.0, ended 2026-12-28):** the chess app was its only user, so the board, the pieces and the apparatus round it are the chess repo's own, in `kol-chess/src/chess/`, with their CSS and `--chess-*` tokens in `chess.css` beside them. **Do not** bring chess parts back into a KOL package; what chess needs that is not about chess is built here, in kol-component, kol-shell or kol-dashboards.

**Eighth UI package — `kol-content` (added 2026-07-09):** the CMS/content system — the two Sanity streams `/stack` (blog editorial) + `/work` (portfolio) — lifted out of `component` into one package. Trigger: **multiple consumers** + a shared content model versioning on its own cadence. Owns the article masthead/cards/portable-text renderer + author/share/sources pieces and the work shelf/list apparatus (embla `ParallaxShelf`, gsap `ScrollDriftGallery`, `WorkViewToggle`). **Shared primitives stay in `component`** — `ContentFilters`/`DropdownTagFilter` (filtering is core, 7–10 consumers), `ShellSearchOverlay`, `GalleryCarousel` (embla wrapper), `Avatar`/`Tag`; kol-content depends on them. Data is consumer-injected; CSS (`.kol-prose`) stays in `kol-theme`. **Not CMS** — `prints` (kol-store, below) and `foundry` (type, kol-website's since 2026-12-05) are separate domains. Supersedes the seven-package count.

**Ninth UI package — `kol-foundry` — retired 2026-12-05** (his word: *"foundry is owned by website so we can retire foundry as a package right?"*): the type-specimen apparatus is kol-website's system now; nothing in the estate imported the package. It left whole at 0.17.0 for `_local/retired/140-foundry-package/` (the text that stood here is in `_local/retired/146-records-before/`). its CSS left kol-theme in 0.257.0 for kol-website's own copy (`FoundryCssComesHome`); the styleguide CSS left kol-theme in 0.256.0 (kol-styleguide 0.33.0 ships it).

**Tenth UI package — `kol-store` (added 2026-07-09):** the commerce / storefront system — `ProductDetailLayout`, `PriceDisplay`, and the gsap `DiagonalMarqueeRiver` — lifted out of `component`; the prints store is its consumer. Form primitives (`QuantityInput`/`SpecList`/`TabsRow`/`Pill`/`Divider`/`Dropdown`) stay in `component`; `gsap` is a peer. **Do not** fold either back into `component`.

**Eleventh UI package — `kol-shell` (added 2026-08-14):** the **application** shell — fixed 48px NavRail + AppShell layout root, PageShell scaffolds, GridCard, SettingsScaffold, WalkthroughPanel, ShortcutsOverlay (moved to kol-component 2026-09-28 so the workshop shell opens the same sheet; kol-shell re-exports it) — lifted from the hand-copied twins in kol-monitor and kol-mirror (AppShellSet lobby brief; the copies had already drifted: shared dead import, shared light-theme bug, two implementations of the same active-state ruling). **Sibling of kol-framework, NOT a variant of it** — framework's SideNav/footer/heroes are *site* chrome with a two-level navTree; this rail is deliberately flat `{icon,path,label}` app chrome. Router-agnostic (`currentPath` + `onNavigate`, children for the outlet); icons via Button's `iconComponent` seam; nav/content/shortcuts consumer-injected. CSS stays in `kol-theme` (`kol-components-shell.css` — rail tokens + the rail-scoped 2026-08-12 active-wash ruling). Consumes `component` + `framework` (ThemeToggle). **Do not** fold shell into framework or component.

**Two names left this list 2026-09-03** (page-header-one-masthead, kol-client-olina).
`ContentFilters` was never in kol-shell — it has always shipped from `kol-component`, and
this sentence was wrong from the day it was written. `PageHeader` WAS shell's and moved to
`kol-component`, deliberately and against this section, on the user's ruling: the app-shell
tier is rails, drawers and the portal frame, and a SITE with no shell could not take the
masthead without installing the whole package for one header — so kolkrabbi.io hand-built it
from `SectionText` on two pages. The rest of that page's stack (`ContentFilters`,
`ContentCollection`, `ContentCard`, `SectionText`) was already in `kol-component`, so the move
reunites one page's components in one package. Nothing circular: shell peers on component.
`kol-shell` does not re-export it — the import path changes, which is the whole migration.

**Amended 2026-10-22 (user ruling, deliberately against "Do not fold shell into framework or
component" above):** the nav rail is ONE component, `NavRail` in **kol-component**, with `variant`
app (the flat rail) · site (kol-framework's `SideNav`, carried class-for-class). It moved out of
kol-shell with `Logomark` and the rail slot because every other host broke this section: kol-shell
hosting it would make kol-framework import kol-shell (a reverse dependency, and a site installing
the app shell for its sidebar — why `PageHeader` moved). kol-shell re-exports all three; kol-framework's
`SideNav` is an alias that keeps the react-router read and the ThemeToggle, which kol-component cannot
carry. The site variant's box CSS still lives in kol-framework.css. The rest of kol-shell stays.

**Same pattern, 2026-11-12 (plan-2026-11-12-float-system W4.1, decided for his review):** `FloatModule`, the one float
Rail shell (header, body, fold, folded pill), lives in **kol-component** and kol-shell re-exports it. PropertyRail
(kol-shell) draws on it, and so do NavRail float and ReadingContents (kol-component), which could not import kol-shell
without a reverse dependency.

**Same pattern, 2026-12-03 (user ruling):** `Breadcrumb` moved from kol-shell to **kol-component** (a control, not a frame; kol-fxr imports kol-component alone), and kol-shell re-exports it.
`ToolRailSlot`, the dock's slot, followed the same day by the same ruling (ToolRailSlotToComponent, kol-fxr): it lives in **kol-component** and kol-shell imports and re-exports it. Since 2026-12-19 it is the old name of `ToolSplit`, kept for one release.

**Twelfth UI package — `kol-hardware`, born `kol-controls` (added 2026-09-01, renamed 2026-09-27):** hardware panel controls for instruments — knob, fader, LED, toggles, rocker, jack socket, panel selector/dropdown/input, module header, the touch `ParamSheet` — lifted from kol-monitor's rack (`KolControlsPackage`; user: *"make a controls package in the ds … it's mainly about mixer strips, knobs and stuff specific to modules, mixers and synth hardware"*). A different TIER from `component`'s app atoms — a rack fader is a 2px track on a 24px panel, not app chrome — so `Fader`/`PanelDropdown`/`PanelLabel` coexist with `Slider`/`Dropdown`/`LabeledControl` by design. Consumers: kol-monitor (rack), kol-mirror (CRT bezel, transport deck), kol-fxr (editor controls). **Routing, the rack, the registry and render loops stay in the consumers**; the package is presentational with seams (`ModuleHeader powered`, `JackSocket`'s routing props, `iconComponent`). Tokens in `kol-theme` (`kol-components-controls.css`, `--kol-ctl-*` — theme-invariant hardware caps, the set's own LED emitters, hex jack roles). **Do not** fold controls into `component`, and do not swap a consumer's rack controls for app atoms.

**Amended 2026-09-27 (user rulings, deliberately against the line above as first written):**
the package is **`@kolkrabbi/kol-hardware`** — *"I like package hardware, its more descript anyway"*;
`kol-controls` 0.4.0 is a deprecated re-export so monitor · mirror · fxr keep resolving until they
move. It is grouped **value · switches · indicators · panel · frames**, and the fifth group,
**frames** (`ModuleFrame` · `ChannelStrip` · `FlipCard`), brings module *composition* in — the
shapes monitor and mirror copied from each other. That reverses "modules and rack composition
stay in the consumers" for the frames only: a frame is slots and a shape; routing, the rack, the
registry and the render loop still stay out. It also carries **the signal engine**
(`./signal`, plain JS): one expression compiler and one ADSR, replacing four drifted copies, and
`EnvelopeGenerator` over it. **Do not** grow frames into wired modules.

**Amended 2026-10-01 (user ruling, deliberately against "`Fader`/`PanelDropdown`/`PanelLabel`
coexist with `Slider`/`Dropdown`/`LabeledControl` by design"):** a control that does the same job
as a kol-component control is that control's **`variant="panel"`**, not a second component —
*"is there a logical reason to have two components that look close to or completely identical
separate?"*. `Fader` → `Slider`, `Knob` → `RotaryDial`, `PanelLabel` → `LabeledControl`; the panel
drawing lives in kol-component and the kol-hardware names are aliases on the retirement ledger
(`PanelDropdown` had already gone this way in kol-controls 0.3.0). What stays in kol-hardware is
what has **no** app twin — a control with a state the app atoms do not have (`IconButton`'s lit
LED key, the switches, the jacks, the LED), the frames and the signal engine. **Do not** merge one
of those without reading it first: `IconButton` was proposed for `Button` and was not one.

**Clients tier** (added 2026-07-03): headless service SDKs — **one package per service contract** (`@kolkrabbi/kol-*-client`), plain ESM, no React, no deps on or from the UI packages; the package version tracks its API contract. First: `kol-media-client`. **Do not** merge clients into a grab-bag package — unrelated contracts must not version in lock-step.

**Engine tier** (added 2026-09-28, user ruling): **plain-JS engines** that more than one package
had written for itself — no React, no DOM, no deps on the UI packages; UI packages consume them,
never the other way round. First two, both lifted out of `kol-workshop`'s `engine/`:
`@kolkrabbi/kol-markdown` (parse, frontmatter read + write, tags, inventory — kol-notes and media
carried their own frontmatter code) and `@kolkrabbi/kol-search` (the query model, scopes, filters,
ranking, facet counts — `ContentFilters`, `MediaLibrary` and `MediaPicker` each hand-rolled a
substring match). The trigger is the same as the UI packages': **a second consumer that exists
today**, not one that might. Each engine gets its own page in `apps/layouts` (`/tools/markdown`, `/tools/search`) where it
is proved before a consumer switches. **Do not** put a React component in an engine package, and
do not merge engines into one grab-bag — they version on their own contracts, like the clients.
**An engine may depend on another engine, never on a UI package** (2026-09-29): the tag graph is
the search index's, so `tagGraph` lives in kol-search and kol-markdown's `buildTagCooccurrence`
adapts onto it (deprecated) — one implementation, not a copy per engine.

**Third engine, `@kolkrabbi/kol-print` — kol-branding's since 2026-12-05:** markdown → a Kolkrabbi A4 document, with the one DOM in an engine on purpose (measured pagination). It left with the brand side (§2); its UI half went with kol-styleguide.

**Fourth engine, `@kolkrabbi/kol-growth` (2026-10-30, GrowthLineStage from kol-atlas — decided, for his review):** kol-fxr's
growing line (differential growth), its `mulberry32` and the orb / SVG-path shape sources. Its consumers are fxr's own loops
(the generator and the effect) and kol-component's `GrowthLineStage`, so the engine is its own package and the stage a
kol-component organism over it. It touches a canvas on purpose (`densityFrom`, the shapes); the sim never
does. Page: `apps/layouts` `/tools/growth`.

**UI package `@kolkrabbi/kol-resume` — kol-branding's since 2026-12-05:** kol-website's resume kit, the person a prop through `ResumeProvider`; it left with the brand side (§2), its app and VOYAGER's resume fixture with it.

**Four frames (2026-10-28, LayoutsAndWebsiteLayout):** `SiteLayout` (kol-framework), `AppShell` (kol-shell, with the AppHub
and AppStudio page sets), `ShellLayout` (kol-workshop) and `WebsiteLayout` (kol-framework — kolkrabbi.io's frame, carried
verbatim, its content as props). **Which pages fit which frame is one list, `scripts/data/nav/placements.js`**, read by
apps/layouts, the four frame docs' `## Pages` tables and `validate-placements`, which fails a page (a `structure` organism)
under no frame and a doc whose table differs.

**APP TIER — struck 2026-11-29 (user ruling: *"now fxr has fully taken editor so we dont really need it do we? just thining about how we try to lightend the codebase?"*, then *"yeah thats the point isnt it? we should plan this"*).** `@kolkrabbi/design-editor`, the editor as one embeddable
`<DesignEditor />`, was the app tier from 2026-09-03, and from 2026-10-08 a mirror of kol-fxr's source. kol-fxr now holds
all of it, so the package, `apps/editor` and `apps/editor-hub` left the tree for `_tmp/2026-11-29-editor-leaves/`
(plan-2026-11-29-editor-leaves-the-ds). There is no app tier. The editor's component-tier parts that are in
`kol-component` stay there until he rules on them (that plan's W4). The struck text is in that folder.

**Left too, 2026-11-29 (that plan's W5, user: *"fxr has disconnected tuner, so you dont really need it either"*, then *"yes, but we can also take mirror and monitor out right?"*):** the engine `@kolkrabbi/kol-tuner` (deprecated on npm) with kol-component's `LogoSystem` and `LogoTuner` (dropped in 0.383.0), and `apps/mixer`, `apps/mixer-hub`, `apps/rack` and `apps/rack-hub`, kol-mirror's and kol-monitor's copies. `kol-hardware` stays. All in `_tmp/2026-11-29-editor-leaves/`.

**Left too, 2026-12-05 (plan-2026-12-05-brand-side-leaves-foundry-retires):** the brand side and foundry (§2, above), and the apps with them. `apps/` is four apps and three fixtures: `layouts` (the four frames, with the former site, studio, media and notes hubs and the rails reference as routes), `tools` (markdown, search, growth and catalog, a page each; folded into `layouts` under `/tools` 2026-12-28), `folio` and `metric` (copies of real website apps), and the fixtures `media-fixture`, `workshop-fixture` and `layouts-fixture` (what layouts reads from the invented client). The brand apps and `identity` are kol-branding's; all in `_local/retired/140` to `145`.

**Do not** collapse packages back into one app, and do not add reverse dependencies (e.g. component importing framework).

## §4 — Packages ship raw source; consumers must be Vite + Tailwind v4

No build step. Packages publish raw `.jsx` / `.css`. The loader uses `import.meta.glob` (Vite-only). Theme is Tailwind-v4-oriented CSS. This is deliberate (source-available, zero build infra) and constrains the consumer toolchain — documented in every package README.

**Do not** add a dist/transpile step without a reason that outweighs losing source-availability and simplicity.

**The one exception is struck (2026-11-29, user ruling, *"now fxr has fully taken editor so we dont really need it do we? just thining about how we try to lightend the codebase?"*, then *"yeah thats the point isnt it? we should plan this"*).** `@kolkrabbi/design-editor` shipped a built
bundle from 2026-09-03; it left the tree with the editor (§3), so every package here ships raw source. The lesson it
left stands: **a package in this scope is versioned HERE or it is not versioned at all.**

## §5 — CSS cascade order is load-bearing

`tailwindcss` → `@kolkrabbi/kol-theme` → `kol-brand-color.css` → `kol-framework.css`. Framework chrome reads `--brand-*` / `--kol-*` custom properties defined upstream of it; reordering breaks theming. Documented in the root README and every consumer.

**Order is not enough — the LAYER is part of the contract (added 2026-07-30).** Framework chrome must be imported **into the components layer**:

```css
@import "@kolkrabbi/kol-framework/kol-framework.css" layer(components);
```

Unlayered rules outrank every layered rule regardless of specificity or source order, so a bare import silently promotes all framework chrome above the theme's type/utility layer. Two consumers then render the same package differently with no version difference — exactly what happened: kol-website layered it, the showcase didn't, and shell header tabs rendered 16px here and 14px there. **A component's type belongs in its own rule, never as a `kol-mono-*`/`kol-helper-*` utility class on the element** — equal specificity means the winner is decided by whichever sheet happens to load last.

## §6 — The showcase is presentation + mined reference

`apps/showcase/` is a Vite app that consumes the packages like any consumer; its pages draw live examples. The usage reference mined verbatim from the KOL apps via `scripts/extract-usage.mjs` is `scripts/data/usage/` (`components/*.md` + `usage-index.json`), for both humans and LLMs. The old showcase, `showcase/`, was retired 2026-12-28 (plan-2026-12-27-next-chess-move-side-rail-folders 3.3).

## §7 — ONE `public/`, at repo root (2026-07-15 user ruling)

Static assets (fonts, images, favicons) live in **one** `public/` at the repo root — never per-app copies. Every Vite app points at it via `publicDir: '../public'` in its config (native mechanism, preferred); a **symlink** is the fallback only for tools that can't be configured. Rationale: multiple `public/` dirs per repo made assets untrackable. **Do not** create a second `public/` — point or link to the root one. Its folders (2026-12-03, plan-2026-12-03-public-folder): `identity/` (written by `pnpm identity:render`, never by hand; `identity/manifests/` the tool apps' manifests), `fonts/`, `samples/` (`photos`, `shapes`, `shelves`), `previews/`. `pnpm validate:public` fails on a file nothing loads.

## §8 — One component set; a theme is values only (2026-11-27 user ruling)

**Read `docs/documentation/00-overview/06-one-system.md` before touching a component, a type class or a Kolbox rule.** It holds every ruling of this work in his words, the test a component passes, and what is done and open. Add his new rulings there the turn he makes them (his word 2026-12-13: "I feel like Im repeating myself so much and I shouldnt have to").

*"in DS we want just ONE set of components with themes"* — *"otherwise we have 3 sets, the showcase components, folio
and editor, I dont want that"*. There is one set of components with one markup. A **theme** (kolbox, folio, the default)
is values only — colours, fonts, radius, heights, padding — as CSS variables under the theme's name. A component never
asks which theme it is in. A `variant` is a different job (a toggle vs a field), never a look.

State on the day of the ruling: kolbox has 204 and folio 81 `variant="kolbox"` / `variant="folio"` branches with their
own markup and classes; that is three sets, and it is the defect. They fold in family by family: what a branch changes as
a value becomes the theme's variable, a different markup is ruled on (real variant, shared by everyone, or dropped), and
the branch goes to `_tmp/`. Float is out (2026-11-24) and is not migrated. Audit: `_tmp/2026-11-27-theme-audit/`.

**Do not** add a `variant="<theme>"` branch or a `--<theme>` class to a component. A font, size or colour that differs
by theme is a theme variable, not a component property.

**Dark is the default (2026-12-05 user ruling: *"dark mode first is our default"*).** Apps boot dark: the root carries `data-theme-default="dark"` (or AppHub's `defaultTheme: 'dark'`), the boot script lands on it when nothing is saved, and a visitor's saved choice still wins.

## §9 — Figma page setup has ONE source (2026-12-03 user ruling)

*"ATOMS in the RULE we are setting for figma structure GOING FORWARD"*. How every KOL Figma file and page is set up — the library's Atoms page copied whole, util holding the doc styles — is written once, in `~/.claude/skills/kol-figma/PAGE-SETUP.md` (the kol-figma skill). The skill, its LAW, the agent, AGENT-CONTEXT and memory point there and never restate it. **Do not** write the setup anywhere else.

## §10 — The DS owns the UI; an app owns its engines (2026-12-08 user ruling)

*"I thought DS owned the chrome fxr ownedd the engine?"* — *"that is fucked up, yes it needs to be documented!"*. Every part an
app draws — a window, a rail, a menu, a control, its frame — is the DS's. An app keeps its engines (state, stores, render
loops, its data) and the wiring that hands them to DS parts. A part an app needs and the DS lacks is a ticket to the DS,
built here, then consumed; an app's own copy of a DS part, or its own window built from DS atoms, is a defect. It held in
practice through tickets and broke where nothing was ticketed: kol-fxr's settings window and its shortcuts search were
fxr's own builds while every other app lacked them (plan-2026-12-08-ds-owns-the-ui).

**Do not** build a window or chrome inside an app; file it here.

## §11 — Gates and checks run last, and only on his yes (2026-12-09 user ruling)

His words: *"I need you to also ASK ME before you … decide to run 100 million gates and checks... because it should be saved for THE LAST … THING on the list"*; *"thats not a … 'per plan' log, THATS A … REPO LAW."*

- `pnpm validate`, any single gate, and any wide check (a walk of many pages, a whole-vault run, a showcase sweep) are the last thing on the list. They do not run per phase or mid-build.
- Ask him before running them, every time. A plan, a goal loop or a skill that says "gates green" does not stand in for his yes.
- Phase logs, docs, showcase examples and tickets written to satisfy a gate wait for the same yes.
- What caused it: plan-2026-12-09-folio-cards ran the gates about ten times and a 200-chapter browser walk inside one 40-minute turn, to fix two rich-text defects.

## §12 — fxr is the origin; ask how fxr deals with it (2026-12-14 user ruling)

Read first: `docs/documentation/04-compositions/29-chassis.md`. The frame is called the Chassis (2026-12-15); Kolbox is only its Style.

kol-fxr is where the Kolbox screens began; Folio came after, and every other app is a child. For any screen, region, part or choice in a Kolbox app, the first reference is how fxr deals with it (`kol-fxr/src/editor/pages/`: `Home.jsx` on `ChassisHome`, `Editor.jsx` on `ChassisEditor`); Folio (`packages/folio`) is read second, and where they differ fxr wins. Reference pictures from elsewhere are for logic, never for the look or the layout. His words: *"fxr is best because it is the beginning, the original folio came after … try to alwasy think 'how is fxr dealing with it'"*.

A new app screen is planned at phone width in the same plan as its desk width: `docs/documentation/10-products/02-chassis/04-phone.md`.

The frame is the Chassis's and the middle is the app's; a part bigger than a rail is a KOL part in a package, and an app file draws nothing: `docs/documentation/10-products/02-chassis/05-the-middle.md`.

## §13: Apps are stations (2026-12-27 user ruling)

*"The way I think about apps is a local dev station. where things can be tested true and other repos know where things live"*. The table of stations is `docs/documentation/09-apps/INDEX.md`.

- A part many repos use has a station here, in `apps/`.
- A part one repo uses lives in that repo.

## §N — Non-goals (do not reopen without an explicit ask)

- No build/transpile pipeline for packages (§4) — no exception since 2026-11-29, when design-editor left.
- No collapsing the five packages, no reverse deps (§3).
- No consumer-facing linking/symlinks (§1).
- No second maintenance home — changes land here, not in kol-monorepo (§2).
