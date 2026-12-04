# Handoff — 2026-12-04 02:10

## Goal of the current arc
Make type in the library right after TG Rot became the default: the Typography page shows every font mode, the text styles sit in three groups that match code, and the specimen components are cut hard. The plan is `.kol/llm-context/plan-2026-12-04-type-in-figma-one-ramp-one-specimen.md`, DRAFT, nothing built.

## Last actions taken (causal trail, newest first)
- Finished the read-only census of the library in three runs: `_local/tmp/006-type-styles-census/census.md`. Nothing in Figma was changed.
- Wrote the plan and folded each read into it (W0 read, W1 Typography page, W2 style groups, W3 specimen fold, W5 leftovers of the font modes plan, W4 publish).
- He published the library after the font modes plan and reported: no TG Rot on Typography, Styleguide is redundant, styles need grouping, kolbox and float look wrong.
- Before that: `plan-2026-12-03-font-modes-tg-rot-default.md` built and logged (`session-log/2026-12-04-tg-rot-default-font-modes-in-code-and-figma.md`).

## Current state / open decision points
- He has said ok to points 1 to 4 (TG Rot column, specimen cut "by million", grouping, kolbox out) and float stays. He has NOT said go on the build. Ask before starting.
- Ruled: specimen masters fold in code first, then Figma; what is left moves to Atoms, Molecules, Organisms by level and the Styleguide page goes to `_trash`.
- His rule for this plan: the kol-figma skill (`PAGE-SETUP.md`, LAW) and util's `↳ Template` page are the rulebook; the agent or main may ask the dotfiles session when the rulebook has no answer.
- Proposed, not ruled: detach the 36 unused kolbox styles from `_trash` nodes (401 text nodes there) so the styles can leave.
- Census gaps: `mono/utility/28` use inside `_trash`; Code Connect for master `2219:53586` (timed out).
- Figma's tool limit stopped the worker twice mid-read; keep reads to one pass per page.

## Next intended action
- On his go: W1.1 first (set variables follow the mode, TG Rot column on Typography), by one kol-figma-agent in the background, briefed with the skill and the template named. Code side of W3.2 (the specimen fold in `packages/styleguide`) can run beside it with a kol-build-agent.

## Working memory not yet in AGENT-CONTEXT
- The Header title "still Right Grotesk" is not waiting on util accepting the library: util's own styles `sans/heading-02`, `sans/heading-05` and `workshop/section-title` are PP Right Grotesk. Fix is in util (plan 5.0), then he publishes util.
- The specimen components in code were written from the Figma masters and only the showcase uses them (`showcase/src/sets/specimen.jsx` and previews), 801 lines in 18 files.
- The folder names come from `docs/documentation/01-foundations/17-type-sets.md` ("font sets", "markdown sets"); that doc still says sans is Special Gothic.
- Six remote styles sit on the library's own layers (`helper/10`, `helper/14-upper`, `mono/12`, `prose/label`, `prose/p`, `prose/h3`), 66 uses on Organisms and Modules.
- Unsent replies to `dotfiles-0d` and `kol-branding-f9` still wait on his "send".
- The lobby watch is still armed; fxr tickets go to a kol-build-agent, code only.
