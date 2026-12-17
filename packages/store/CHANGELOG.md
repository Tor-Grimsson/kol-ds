# @kolkrabbi/kol-store

> Started 2026-08-14 at 0.1.1 — earlier versions shipped without entries (that history
> lives in the repo's session logs). From here every publish adds an entry, and
> breaking or global-surface changes are flagged **BREAKING**.

## 0.5.2 — 2026-12-16

- PrintBuyButton defaults to `sm`, 24 high as before. Needs kol-component 0.456.0 and kol-theme 0.297.0.

## 0.5.1 — 2026-12-13

- Comments out: every comment the no-comments rule does not allow is gone (`docs/operations/11-development-rules/01-no-comments.md`); the code is unchanged.

## 0.5.0 — 2026-12-13

- **BREAKING: 2 unused parts removed** (plan-2026-12-13-component-families W4): ProductDetailLayout and PrintGridCardGsap. kol-website opens a print as a panel over its grid and has its own card. Nothing in the estate imported them.

## 0.4.0 — 2026-12-13

- **Look:** The buy button: the one action of its surface asks for the colour with `tone="accent"`, as `tone="primary"` is the grey fill again (kol-theme 0.277.0, plan-2026-12-13-tones-mean-one-thing W2.1).

## 0.3.2 — 2026-12-05

Peer floor raised: kol-component ≥ 0.237.0.

- **`PrintBuyButton` passes `tone`:** `tone="primary"` and `tone="inverted"` where it passed the deprecated `variant="primary"` and `variant="secondary"`. The same buttons.
- Each component's doc comment opens with a one-line summary. No code change.

## 0.3.1 — 2026-09-29

- `PrintBuyButton`'s coming-soon button is the default tone, not the inverted fill.

## 0.2.0 — 2026-08-26

- **BREAKING — the DS tier is a peer, not a dependency.** kol-component · kol-theme move from
  `dependencies` to `peerDependencies` with a `>=` floor (>=0.68.1 · >=0.51.0).
  A 0.x caret in `dependencies` had pnpm nesting a private, stale copy of the tier
  under this package — a consumer bumped to kol-component 0.68.1 was still rendering
  this package's imports from the pinned line, so no DS fix since could reach those
  surfaces. The consumer now supplies ONE copy; the floor is the version this
  package's named imports were walked against. Same shape as kol-dashboards and
  kol-shell. Consumers: install the tier yourself and drop any `pnpm.overrides`
  forcing one copy.
