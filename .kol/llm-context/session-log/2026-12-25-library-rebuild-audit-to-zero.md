# Session: Library rebuild, the audit to zero and Example in light

**Date:** 2026-12-25 (work done the evening of 2026-12-24)
**Agent:** Grim (Claude Fable 5.2), Figma work by one kol-figma-agent, resumed twice
**Summary:** The skill's three audit scripts ran on the rebuilt library file for the first time, its 141 errors went to 0, and util's `Example` reads in light mode on all 464 instances. Nothing in the rebuilt file is published.

## Changes Made

### Figma, library--util `l0tvnukIzRz2TzVCfmJhav`
- `Example` `129:972`: title, text and preview ground bound to the rebuilt library's `surface/on-primary`, `fg/64` and `surface/sunken`. He published util.

### Figma, rebuilt file `pkH8n7uJB7rIZltD92GtFk`
- Clip content on for 106 frames, at their masters.
- CodeBlock, PopoverPanel and TimelineDock hold their header, footer or toolbar as slotted instances; new parts CodeBlock/header, CodeBlock/footer, TimelineDock/toolbar.
- Rail's variant `nav` is `showNav`, CodeBlock's `header` is `showHeader`; `_MenuRow`'s drawn check is the icon instance. 13 old layers in `_trash`.
- All 464 `Example` instances swapped to util's published version with `swapComponent`; texts, overrides, recoloured words and nested instances counted equal before and after.

### Files Modified
- `~/.claude/skills/kol-figma/scripts/audit.js`, `nesting-check.js` — pages found by name, not the old library's ids; `sheet-background` and `list-two-lit` corrected; 17 exempt entries (21 errors) where the code draws against a Figma law, each with its code line. Earlier copies in `_local/retired/317-figma-scripts-by-page-id/`.
- `.kol/llm-context/plan-2026-12-24-rebuild-audit-errors.md` — new, built.
- `docs/operations/10-figma/11-molecules.md`, `12-organisms.md`, `13-remaining-groups.md`, `14-showcase-pages.md` — kept in step.
- `.kol/llm-context/playbook/2026-10-31-figma-library.md` — entries 18:33, 19:04, 19:35.

## Current State

### Working
- 18 library pages: `audit.js` 0 errors and 39 exempt, `invalid-assets.js` 0 and 0 in 1152 components, `nesting-check.js` 3076 of 3076. 0 unlinked, 0 renamed, 0 on a master in `_trash`.
- `Example` reads in light (Avatar's page frame checked).

### Known Issues
- The 21 new exemptions are the agent's call; he has not ruled on each.
- 2262 audit warnings untouched (plan W5, parked).
- `Example`'s line, code block and View Code are still on the old library's colours; the code block stays dark in light.
- `_held` (27 masters) waits for his ruling. kol-theme 0.304.0 unpublished.
- I started the build when he had asked for a plan; he stopped it. It had changed nothing.

## Next Steps
1. He publishes the rebuilt file and kol-theme 0.304.0.
2. His ruling on `_held` and, if he wants it, on the 21 exemptions.
