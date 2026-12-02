# 🏁 Milestone: the iconset's icons into the code

**Date:** 2026-11-28
**Agent:** Claude (Grim), MBP; Figma by kol-figma-agent, code by kol-build-agent
**Arc:** plan `plan-2026-11-23-icons-to-code.md`, W1 to W18: the icons drawn in the iconset Figma file brought into `packages/icons`, and the Figma library filled from the code.
**Delivered:** `@kolkrabbi/kol-icons@0.74.1`, live. One build file (`iconset--kol-ds-ui`), one way: iconset file, then code, then the library `❖ library--kol-ds-ui`. The Interface set is 484 names in nine groups that are the same in all three places, every icon flat (one component, its shapes, at most one shared base), stroke 1.5, whole pixels. The Editor set gained a stroke family, a text-format family and a `kolbox` group; the library has a master for every Interface, Editor and Signal code file and its old Kolbox `Icon` set is retired.

## What closed
- Editor and Signal sets into code (W1 to W7) → done, shipped in 0.72.0 and earlier.
- Interface page rebuilt on shared bases, his review rounds (W8 to W15) → done; rulings live in `~/.claude/agents/kol-figma-agent.md` § Iconset rules.
- Code catches up with the page (W16) → done, 0.73.0; old names aliased, retired names listed in `docs/operations/01-release/04-retirements.md`, files in `_tmp/2026-11-28-icons-interface/retired/`.
- Wrap-up (W17): warning icon, publish, library sync → done; `code` family restored and `code-brackets`, `code-terminal` named in 0.73.1.
- Library leftovers and text-format icons (W18) → done, 0.74.0; `euro`, `pound` restored and his `dollar` in 0.74.1; `WriterFormatIcons` filed to kol-fxr and closed there.
- The icon variables in the iconset file → deleted.
- Docs → `docs/operations/10-figma/01-file-setup.md` and `03-icon-work.md` name the iconset file as the build file; inventory and authoring docs follow the set.
- W18.4 and the other leftovers → parked at `backlog/2026-11-28-icons-parked.md`.
- The library publish click and the push of this repo → his; nothing in the plan waits on the agent.

## The arc (brief)
- 2026-11-21 to 11-24: the iconset file filled and rebuilt to his six-row system; the Editor set into code (`2026-11-22-…`, `2026-11-23-…`, `2026-11-24-editor-icons-to-code-editor-matched-to-figma.md`).
- 2026-11-27 to 11-28 morning: Signal, then the Interface page by hand on the main thread, family by family (`2026-11-28-iconset-interface-page-families-on-shared-bases.md`).
- 2026-11-28 afternoon on: he moved the Figma work to the kol-figma-agent; all nine frames flattened and regrouped, code caught up, three publishes, the library synced (`2026-11-28-iconset-interface-agent-pass-all-nine-frames.md` and its amendments).
- The lessons he paid for: a base is the whole shared shape; rows only by base; judge by eye; take multi-nested components and simplify them; tag every other meaning; a restore is only the restore; do exactly the asked change and stop.
