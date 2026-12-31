---
title: Phase log
type: index
status: active
created: 2026-09-30
updated: 2026-12-31
description: Every run of work, newest first
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[../INDEX|Operations]]"
---

# Phase log

Every run of work, newest first. An entry holds two tables (the **phases** (what was done, with the
docs it touched) and the **decisions** (who ruled what)) and links the plan it ran from. Not a
package changelog: this is where to look for *"did I already raise this"* or *"that was on a list"*.

A finished plan is copied into `_files/` unchanged and does not change again. Each run adds its entry
here in the same pass that closes it.

**Titles fit the rail:** at most three words and 22 characters, no leading *The*; `+` joins a pair
(`App frame + curves`). A longer title clips in the Development rail. Enforced by
`validate:metadata` (M3).

| Date | Run | What was done | State |
|---|---|---|---|
| 2026-12-31 | [[2026-12-31-fxr-lacks-and-chess-gaps\|Chess gaps + fxr]] | What fxr drew that KOL lacked, the 18 chassis gaps from kol-chess and phrm's Media ticket: seven packages in one release | published |
| 2026-12-31 | [[2026-12-31-last-nine-and-phrm-five\|The last nine and phrm's five]] | fxr's last nine own parts and phrm's five: rail rows, overlay names, a frame's fill, a big grid, Media's menu | published; the theme's text smoothing waits for him |
| 2026-12-31 | [[2026-12-31-fourteen-inbox-tickets\|The 14 inbox tickets]] | 13 tickets from six apps in one release: rails, Home, phone sizes, Preview window, DropZone | published; the Figma ticket waits |
| 2026-12-31 | [[2026-12-31-after-his-review\|After his review]] | a frame's fill, one Clouds, Generate over the open file, keys on what lacked them | published and in kol-fxr; the Figma paste waits for him |
| 2026-12-30 | [[2026-12-30-recap-charts\|Recap charts]] | kol-dashboards for the recap: an entry on every chart, CalendarHeatmap's pick, colour and year, RadialBars, LineageChart | built and measured, not published; the motion is not recorded |
| 2026-12-29 | [[2026-12-29-second-look\|Second look]] | his points P49 to P81: showcase, Schedule, docs alone, Folio, Resume, Print, mobile | published, the title's fade waits on his phone |
| 2026-12-29 | [[2026-12-29-everything-left\|Everything left]] | the four tickets from kol-hq, Classic, vcap's pages, the interface board | published, nothing checked, on his word |
| 2026-12-29 | [[2026-12-29-tables\|Tables]] | the table to its references: the cell, the row, the data table | published, measured on the showcase |
| 2026-12-16 | [[2026-12-16-colour-cut\|Colour cut]] | one accent per theme, brand colours out, colour names 675 to 399, Figma 412 to 193 | published, Figma library waits on his publish |
| 2026-12-15 | [[2026-12-15-one-search\|One search]] | one search for every app, Folio's switcher, the showcase points, a page for every app | published |
| 2026-12-15 | [[2026-12-15-folio-host-pages\|Folio host pages]] | the host's pages in Folio, the Chassis named and written, the lobby cleared | published |
| 2026-12-14 | [[2026-12-14-chess-held-to-fxr\|Chess on fxr]] | the chess Database and B rebuilt on fxr's Home and Editor, R6 | built |
| 2026-12-13 | [[2026-12-13-checks-that-see\|Checks that see]] | page checks in both Styles, the chess Database rebuilt | built |
| 2026-12-13 | [[2026-12-13-chess-ui-match\|Chess UI match]] | chess parts matched to KOL, chess B in the Workbox look | built |
| 2026-12-13 | [[2026-12-13-effects-page-and-rails\|Effects and rails]] | one Style on the effects page, the two rails matched, chess into apps | built |
| 2026-12-13 | [[2026-12-13-family-pages\|Family pages]] | one component per card, families pictured, Styles explained | built |
| 2026-12-13 | [[2026-12-13-tracker-to-green\|Tracker to green]] | the check corrected, every own-code failure fixed | built |
| 2026-12-13 | [[2026-12-13-system-tracker\|System tracker]] | every component against the test, generated and gated | built |
| 2026-12-13 | [[2026-12-13-kolbox-light-neutral\|Kolbox light neutral]] | white grounds, black ink, ramp fills; dark's ground untinted | published |
| 2026-12-13 | [[2026-12-13-no-style-variants\|No Style variants]] | 258 `variant="kolbox"` uses say their job | published |
| 2026-12-13 | [[2026-12-13-component-families\|Component families]] | families, 41 parts out, one name per job, the Workbox off float | published |
| 2026-12-06 | [[2026-12-06-media-one-build\|Media one build]] | Slot; one MediaViewer for the explorer preview, the window preview and Quick Look; Figma masters and the Kolbox screens from the same masters | built, nothing published |
| 2026-12-06 | [[2026-12-06-folio-in-kolbox\|Folio in kolbox]] | folio in kolbox's browser frame: library, reader and writer; media parts take a kolbox skin, viewed in `apps/media`; the folio variants, mockups and masthead retired | built, nothing published; W7 waits on his review and publish |
| 2026-12-06 | [[2026-12-06-tg-fonts-woff2\|TG fonts woff2]] | the TG fonts load woff2 from the Glyphs export, TG Rot italic, the font users list | built and published |
| 2026-12-06 | [[2026-12-06-validate-green\|Validate green]] | every gate clean: header comments, vault docs, 19 aliases dropped, the code gates, previews; validate runs before a publish | built and published |
| 2026-12-09 | [[2026-12-09-folio-home\|Folio home]] | the book card, the rail, the sort menu and the menu's check column, folio's settings, the reader on kol-framework's `MarkdownBody` | built |
| 2026-12-09 | [[2026-12-09-settings-window\|Settings window]] | the shortcuts search lifted; the DS-owns-the-UI law; fxr's settings window in kol-shell with Mode and Style; media and folio on it | built |
| 2026-12-08 | [[2026-12-08-size-tokens\|Size tokens]] | the control size tokens are `--kol-size-*`, the old names aliases for one release; the word is "step"; a gate | published 2026-12-08 |
| 2026-12-08 | [[2026-12-08-default-on-roles\|Default on roles]] | grounds, lines and text inks name a role in both skins; a colour measure and a gate | published 2026-12-08 |
| 2026-12-08 | [[2026-12-08-one-build-per-control\|One control build]] | Default and Kolbox draw one control build: Kolbox's geometry in the components, the skin's density as one ladder, the colour roles on Default, a measure and a gate | published 2026-12-08 |
| 2026-12-05 | [[2026-12-05-figma-follows-the-move\|Figma follows the move]] | the library catches up with the day's code; mark slots; `❖ kol-branding--library` with the 99 identity marks | built; both publishes are his, then the swap script; the 24 brand masters wait on a rebuild |
| 2026-12-05 | [[2026-12-05-brand-side-leaves\|Brand side leaves]] | foundry retired; the brand side, the identity marks and `apps/identity` to kol-branding; the hubs, rails and engine apps folded into `apps/layouts` and `apps/tools`; the bases take a mark as a slot | built, published; the identity aliases drop 2027-01-04 |
| 2026-12-05 | [[2026-12-05-closing-plan\|Closing plan]] | what the type plan, the float rename and the nine fxr tickets left open: the `app` and sans set names in Figma and code, the ui roles on the sans, the editor icons out of the kolbox folder, aliases for the renames, the focus ring on Tab | published, 9 of 9 tickets closed; the library publish is his |
| 2026-12-04 | [[2026-12-04-type-in-figma\|Type in Figma]] | TG Rot on the Typography page, text styles in three groups, the Specimen kit folded to ten, the font modes' display steps and tracking | built, kol-styleguide published; the library publish is his |
| 2026-11-29 | [[2026-11-29-editor-leaves\|Editor leaves]] | `packages/design-editor`, `apps/editor`, `apps/editor-hub` and `apps/tuner` to `_tmp`; the workspace, the showcase and the docs forget them; ARCHITECTURE strikes the app tier and the build exception | built, nothing published; W3 (npm) and W4 wait |
| 2026-11-28 | [[2026-11-28-fxr-tickets\|Fxr kolbox tickets]] | kol-fxr's six kolbox tickets: two accents and one `accent` prop, 1px carets, Dropdown under its field, Input for words, Figma's tooltip, the prompt's Enter on key up | published, tickets closed |
| 2026-11-13 | [[2026-11-13-float-file-screens\|Float file screens]] | float Figma file: Labs, Randomiser, Record and Metric dashboards (tabs/standard + float with a main view, desktop + phone), the Ebook system in two styles; Figma LAW 18–20 + audit checks | built, nothing published; library masters open |
| 2026-10-31 | [[2026-10-31-icon-batch-scan\|Icon batch scan]] | the 252-icon ClaudeListIconSet batch scanned before import: 19 batch clusters, 11 duplicates of shipped glyphs, 8 name collisions, a group and a name per icon; four new groups proposed (`time`, `chart`, `data`, `place`) | scanned, import is his session; nothing landed |
| 2026-10-31 | [[2026-10-31-metric-rebuild\|apps/metric rebuilt on KOL parts]] | scan of 71 local components; raw `<button>` 11 → 0; six hand-made menus → one new kol-component `Menu`; `Button variant="bare"`; `Dialog` on the overlay panel; filter chips in the toolbar, Deploys tab on `SettingsSections` | built + verified locally, his review; nothing published |
| 2026-10-31 | [[2026-10-31-figma-library\|The KOL Figma library]] | the code-built Figma mirror: tokens, 441 icons, atoms → organisms, layouts, app pages, breakpoints, Code Connect; kol-theme 0.202.0's neutral ramp | built W1–W15, W16–W19 running, the library publish is his |
| 2026-10-28 | [[2026-10-28-document\|Document space]] | kol-atlas's documents as pages on the site rail: `apps/document-fixture`, the kol-markdown additions proved in `apps/markdown`, `apps/document` with `MarkdownPage` (born there) and the index, Round 23 on the body face | built, his review of the app and the round; nothing published |
| 2026-10-24 | [[2026-10-24-site-hub\|Site hub]] | the site-rail shape made once: `apps/site-hub` on `PageLayout` and `NavRail variant="site"` with Home, Brand and Assets on VOYAGER, the rest of the rail as rows; the render gate clean, the walk 33/33 | built, the look and the pages wait on the user |
| 2026-10-24 | [[2026-10-24-home-library-one-card\|Home + Library]] | Home is the user's saves, Library is what ships; one card everywhere (modules and shipped presets too); `StudioDetail` and one slug scheme; the file rail's Date, Size and Upload image; covers are the output: DS wave published, fxr, mirror, monitor taken through by step message, closed by the extended pass | published, the three repos adopted |
| 2026-10-05 | [[2026-10-05-labs-and-generator\|Labs + generator]] | fxr rehearsed as `apps/editor-hub`; five regressions fixed; `apps/panels` rebuilt; `apps/labs` and `apps/generator`; one frame for both: a rail at a desk, a sheet on a phone | published, review by eye |
| 2026-10-02 | [[2026-10-02-question-round\|Question round]] | round two's open calls answered and built: rail sections and glyphs, the walls, the graph, the hardware twins merged, Button's variants, Sets as parts, the rack, demo → preview, tool previews, the gap scan |
| 2026-10-01 | [[2026-10-01-review-round-two\|Review round two]] | the second review built: palette keys, results page, Lookup and Start, Modules, one component-page frame, the preview scan and 44 demos, the component audit | published, Round 6 waits on the user |
| 2026-10-01 | [[2026-09-30-showcase-review\|Showcase review]] | the user's review built: the rail at any depth, a page per group, descriptions and tags, search, color, atoms, knobs, load more, apps | built, publish waits |
| 2026-09-30 | [[2026-09-30-library-taxonomy\|Library taxonomy]] | the parents named and made the tabs: Composition, Collection, Search; homes and diagrams; Cards a set; single-package sets on the package page | built, review by eye |
| 2026-09-30 | [[2026-09-30-showcase-fixes\|Showcase fixes]] | the review's corrections: rails, homes, search palette, Group by, Packages, Search views | published, review by eye |
| 2026-09-30 | [[2026-09-30-showcase-build\|Showcase build]] | the audit built: categories, homes, rails, cards, editor, touch | published, review the agent's decisions |
| 2026-09-30 | [[2026-09-30-phase-log-and-audit\|Phase log + audit]] | this log, the open-questions page, the audit of names, homes, categories and tags | built, audit waits on the user |
| 2026-09-29 | [[2026-09-29-apps-review\|Apps review]] | five render gates; `<tool>-hub` naming; Studio, panels, VOYAGER, brand catalogue | published |
| 2026-09-28 | [[2026-09-28-showcase-refinement\|Showcase refinement]] | the space table, per-space rails, search with two doors, the engine tier | published |
| 2026-09-27 | [[2026-09-27-editor-inspector-rebuild\|Editor inspector]] | three named panes, Affinity's tool row, fxr's transport | published |
| 2026-09-27 | [[2026-09-27-editor-ds-sync\|Editor on KOL]] | the editor's copies → KOL, one icon system, the inspector pass | published |
| 2026-09-27 | [[2026-09-27-app-frame-and-curves\|App frame + curves]] | the tool frame written; curves rebuilt on kol-hardware | published |
| 2026-09-27 | [[2026-09-27-deconstruction-roadmap\|Deconstruction roadmap]] | editor core + packs, kol-hardware, the signal engine | published, tracks 4–6 open |
| 2026-08-09 | [[2026-08-09-membership-and-preview-contract\|Membership + previews]] | tiers re-ruled; atoms paint; the Utilities group | Wave E published, A–D open |
| 2026-08-01 | [[2026-08-01-gruvbox-color-matching\|Gruvbox color matching]] | parked | waiting on the user |
| 2026-07-30 | [[2026-07-30-quarantine-and-readmit\|Quarantine + readmit]] | four rules, the admission gate, 11 categories readmitted | built |
