---
component: TypeRolesWhichFollowTheStyle
source: kol-website/apps/foundry/src (plan .kol/llm-context/plans/2026-12-11-foundry-full-kol.md W1)
staged: 2026-12-11
status: draft
deps: []
---

# Type roles: which ones follow the style

**Staged:** 2026-12-11 by kol-website. A docs and naming issue, not a component.

## The issue

KOL has three class sets that can all be read as "the label / UI text", and nothing says which of them follows the style (Default or Kolbox):

| set | family | follows the style? |
|---|---|---|
| `kol-sans-d*/h*/u*/t*/l*` (the library ramp) | TG Rot in every style (the default font mode) | no |
| `kol-helper-*` | mono in every style | no |
| `kol-ui-*` (`label`, `row`, `body`, `title`, …) | a per-style variable; kolbox sans | yes |

The website's typography doc (and the lookup) presents `kol-helper-*` as *the* single-line chrome class and the `kol-sans-*` ramp as the sizes to use. Neither says it is fixed to one family whatever the style, and neither points at `kol-ui-*` as the style-aware set.

## How it went wrong in practice (kol-website foundry, 2026-12-11)

The task: move the foundry app's text onto KOL type, so it works in both Default and Kolbox.

1. **Took the library ramp** (`kol-sans-d6`, `-h5`, `-u5`, `-t5` …) as "KOL's type scale", the nearest step to each measured size. All of it draws in TG Rot, so the whole UI (body, labels, facts, rails) switched from Inter to TG Rot. The user: *"TG rot took the role of right grotesk which in kol was headers not body or label."* Nothing in the ramp's name or doc says it is the headline face.
2. **Remapped to roles**: headings `kol-sans-display-*` / `-heading-*`, body `kol-sans-body-*`, single-line labels `kol-helper-*` (as the doc says). The labels then drew in **mono in kolbox**, which uses no mono. The user: *"why is this mono here? because kolbox doesnt use mono, what is causing the confusion?"*
3. **The right set**, `kol-ui-*`, was found only by reading `kol-type-ui-classes.css`. It stops at 11px for label and row (title 16, body 14), so a 14px single-line label (a card's name bar, a picker) has no style-aware role.

Two wrong passes, both from following the docs as written.

## Asks

1. The typography doc and lookup say, per set, whether it follows the style: the ramp is TG Rot always (headlines), `kol-helper-*` is mono always (Default's chrome), `kol-ui-*` is the style-aware UI set.
2. One sentence for a consumer: "UI text that must work in both styles → `kol-ui-*`."
3. Decide whether `kol-ui-*` needs a larger single-line label step (14) for site-scale UI, or whether a site should do something else there.

## What stays in kol-website

The foundry still has `kol-helper-*` on 11 single-line labels (try-it pickers, slider labels, Trial and Buy, card name bars, style counts). They move once the right role is named here.

## More evidence 2026-12-12: metrics and the website in kolbox

The same `/d` check on metrics and eleven kolkrabbi.io pages: `kol-helper-10`, `-12` and `kol-mono-12` stay mono in all three apps; `kol-mono-20` carries every number on the metrics tiles; the website adds `kol-mono-8` to `-16` and `kol-helper-14`, `-16`. A whole dashboard's figures stay mono in a style that has none.

## 🟢 CLOSED — 2026-12-12

The typography doc (`docs/documentation/01-foundations/03-typography.md`, section Style-aware sets) and the lookup now say, per set, whether it follows the Style, measured in both: `kol-ui-*` (but rail-title and brand) and `kol-hw-*` follow; `kol-helper-*` and `kol-mono-*` are mono in both; the sans sets follow the font mode. One sentence for a consumer: UI text that must work in both Styles uses `kol-ui-*`. Shipped with kol-theme 0.276.0 (plan-2026-12-12-two-simple-tickets W1). Ask 3, a 14 single-line label step for `kol-ui-*`, is not answered here.
