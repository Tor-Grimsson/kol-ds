---
component: LabeledControlSection
source: kol-fxr/src/editor/nav/LabeledControlSection.jsx
staged: 2026-12-09
status: draft
deps: [LabeledControlSection]
---

# LabeledControlSectionCollapsible

`LabeledControlSection variant="editor"`: `collapsible` (the head's press folds it, `data-collapsed`), and the empty right-rail title dimmed. From kol-fxr ticket ForksBackToKol (plan-2026-12-08-ds-owns-the-ui 1.4): fxr's copy of `LabeledControlSection` goes back to KOL's, and this is what KOL's lacks. Read on kol-component 0.416.0, kol-shell 0.144.0, kol-theme 0.265.0.

## KOL today
KOL's section has no collapse: no state, chevron, press or `data-collapsed` (`organisms/SettingsPanel.jsx:208-235`). A section with no rows draws its title in the full ink.

## fxr's copy
fxr's copy takes `collapsible` (`src/editor/nav/LabeledControlSection.jsx:12-21`, plan 91 6.2, Figma's Pages and Layers heads): a press on the head folds the section to its head, a chevron shows it, and the folded section carries `data-collapsed` (`:29`). `src/editor/nav/SectionSplit.jsx` reads that attribute to let a folded section shrink to its head's height. Users: `src/editor/ui/LeftRail.jsx:82`, `:85` and `:175`. Second, a section in the right rail with no rows draws its title in oq-72 (`:43-44`), as Figma dims an empty Fill, Stroke or Effects head. Note: fxr's ~105 calls pass `variant="kolbox"` or nothing; the branch that matches fxr is `variant="editor"` (the old `kolbox` word maps to `rail`). fxr will change its calls; nothing to do in KOL for that.

## Done when
On the Editor's left rail, a press on Pages' head folds it to the head (`data-collapsed` on the section, chevron turned), and a second press opens it. A right-rail section with no rows draws its title in oq-72, measured in the browser.

## Return
fxr imports `LabeledControlSection` from KOL at that version and retires `src/editor/nav/LabeledControlSection.jsx` to `_local/retired/`; ForksBackToKol in fxr closes when all eleven have returned.


## ✅ RESOLUTION — 2026-12-09 · kol-component 0.418.0

`collapsible` on `variant="rail"` and `"editor"`: a press on the head folds the section (`data-collapsed`), chevron on the head's hover. fxr: Layers folds and opens. Not taken: an empty right-rail title dimmed to oq-72 (this section carries his ruling that the title keeps the full ink).

**Remainder here:** his call: an empty right-rail section's title, full ink here against oq-72 in fxr
