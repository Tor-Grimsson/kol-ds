# @kolkrabbi/kol-foundry

## 0.17.0 — 2026-12-03

- **BREAKING (moved asset paths): every font URL is under `/fonts/tg-typefaces/`.** `typefaceConfig` named `/fonts/TGMalromur…`, `/fonts/TGDylgjur-Regular.otf`, `/fonts/TGGullhamrarVF.ttf` and `/fonts/TGTrollatunga-Regular.otf`, and `GlyphMetricsGrid`'s default named `/fonts/tg-foundry/TGMalromurItalicVF.ttf`; all are now `/fonts/tg-typefaces/<file>`. Serve the foundry's latest exports (`kol-foundry/typefaces/*/export/`) in that folder.

## 0.16.0 — 2026-11-08

- Renders `IconLoader` (kol-icons' `Icon`, renamed; `Icon` is its deprecated alias). Peer `@kolkrabbi/kol-icons` >=0.68.0.

## 0.15.0 — 2026-10-30

- **`TextPressure` `variant="intro"`** (TextPressureIntroVariant, kol-website): the retired kolkrabbi.io behaviour — window-wide `mousemove` · `touchmove` with no hover gate, the follower starts at the container centre so the glyphs are bent from the first frame, `wdth` 5–200, falloff is the title width / 2, and the loop runs mount → unmount. `default` is unchanged; reduced motion stays static in both. `WebsiteIntroLoader` passes `variant="intro"`.

## 0.14.0 — 2026-10-28

- **`WebsiteIntroLoader`** (LayoutsAndWebsiteLayout, kol-website): kolkrabbi.io's intro curtain carried verbatim beside `LoaderIntro` — the word in a variable font on this package's `TextPressure`, the arrow, and the scroll · touch · key gestures `LoaderIntro` dropped. Its own name because `IntroLoader` is a ledger alias of `LoaderIntro`. The word and font are props (`text` · `fontFamily` · `fontUrl`); the cursor trail is kol-framework's, so kol-framework ≥ 0.62.0 is a peer.

## 0.13.0 — 2026-10-17

- **`LoaderIntro`** — `IntroLoader` renamed to the `Loader<Job>` convention beside `LoaderOverlay` · `LoaderApp` (AppLoader, kol-monitor). It stays in kol-foundry: it is drawn by `TextPressure`, a live-font component, and kol-component may not import foundry. `IntroLoader` and the name before it stay as aliases (ledger).

## 0.12.0 — 2026-10-02

- **Changed:** `FontViewerComponent`'s sliders are kol-component's `Slider readout="value"`.

## 0.11.0 — 2026-09-30

**The names audit** (plan-2026-09-29-phase-log-and-showcase-review — the names audit + W3–W6).

- **`IntroLoader`** — `ColorLoader` renamed: it is the site's intro curtain (a TextPressure wordmark), and nothing about it is color. `ColorLoader` stays as an alias on the retirement ledger (`docs/operations/01-release/04-retirements.md`).
- "Swap colors" in the font viewer; comments: one spelling, `color`.

> Started 2026-08-14 at 0.5.5 — earlier versions shipped without entries (that history
> lives in the repo's session logs). From here every publish adds an entry, and breaking
> or global-surface changes are flagged **BREAKING**.

## 0.6.0 — 2026-08-26

- **BREAKING — the DS tier is a peer, not a dependency.** kol-component · kol-icons · kol-theme move from
  `dependencies` to `peerDependencies` with a `>=` floor (>=0.68.1 · >=0.18.0 · >=0.51.0).
  A 0.x caret in `dependencies` had pnpm nesting a private, stale copy of the tier
  under this package — a consumer bumped to kol-component 0.68.1 was still rendering
  this package's imports from the pinned line, so no DS fix since could reach those
  surfaces. The consumer now supplies ONE copy; the floor is the version this
  package's named imports were walked against. Same shape as kol-dashboards and
  kol-shell. Consumers: install the tier yourself and drop any `pnpm.overrides`
  forcing one copy.

## 0.5.6 — 2026-08-15

- `TypefaceVariablePreview`'s heading wore the dead `kol-heading-sm` t-shirt
  stop (no rule in kol-theme) — mapped to `kol-sans-heading-04`.

## 0.5.5 — 2026-08-14

- Doc-comment only: the example font path in `GlyphMetricsGrid` lowercased to
  `/fonts/right-grotesk-ttf/` (the component takes font URLs as props — no behavior
  change; rides the theme 0.41.0 font-folder wave).
