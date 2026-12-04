# Session: Figma page setup gets one source; util in the Atoms setup

**Date:** 2026-12-03
**Agent:** Claude Opus 5.5 (main thread, kol-figma-agent runs)
**Summary:** The Atoms page setup is written once in `docs/operations/10-figma/06-page-setup.md` and everything points there; `❖ library--util` brought into it, with a reference page.

## Changes Made

### Files Modified
- `docs/operations/10-figma/06-page-setup.md` — new, the one source: checklist a–g, width ladder 1200/1600/2000/2200/2400, one width per section, util's doc styles
- `docs/operations/10-figma/INDEX.md`, `docs/documentation/INDEX.md`, `01-file-setup.md` — point to it
- `ARCHITECTURE.md` §9, `AGENT-CONTEXT.md` — point to it
- `~/.claude/skills/kol-figma/LAW.md` rule 24, `SKILL.md` §5, `~/.claude/agents/kol-figma-agent.md` §0 — point to it, no restating
- `~/.claude/skills/kol-figma/scripts/audit.js` — `doc-no-labels` added; `doc-frame-too-wide` now checks the ladder
- memory: `convention-is-the-reference-page`, `no-new-audit-checks`, global MEMORY pointer

### Figma (util, l0tvnukIzRz2TzVCfmJhav)
- Annotation labels on every util set
- Doc frames on the ladder, one width per section
- `↳ Template` (48:10): five sections 1200–2400 of placeholder sets showing every rule; old Family A/B in `_trash`

## Current State

### Working
- util matches Atoms; Template page shows the system

### Known Issues
- util's Styles page documents KOL-DS-UI's text styles, not util's — he deletes it (GUI)

## Next Steps
1. His util publish, then plan-2026-12-03-library-widths W3 (library rebinds to util's doc colours), then his library publish.
2. Library doc frames to the ladder and one width per section (not yet briefed).
