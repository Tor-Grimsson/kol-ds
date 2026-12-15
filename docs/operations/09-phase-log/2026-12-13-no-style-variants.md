---
title: No Style variants
type: log
status: active
created: 2026-12-13
updated: 2026-12-13
description: Every variant=kolbox inside KOL says its job
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-13-component-families|Component families]]"
---

# No Style variants

**Run:** 2026-12-13. **Plan:** `_files/plan-2026-12-13-no-variant-names-a-style.md`. **State:** published (kol-component 0.440.0, kol-shell 0.160.0, kol-dashboards 0.22.0).

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | the sweep table: per component, the job name that draws what the word drew | every use mapped, 0 unknown |
| 1.2 | 258 call sites rewritten by script; new names ButtonSplit `joined`, RailHint `docked`, StepList `rail`, Table `files`, DropdownStepper `fused` | 0 `variant="kolbox"` left; 11 previews pictured before and after, identical |
| 1.3 | kol-fxr ticket NoVariantKolbox: 316 uses with the swap per component | filed |

## Decisions

| Decision | Who | When |
|---|---|---|
| A variant is a job, never a look; the word stays accepted as an alias | him (rule, `06-one-system.md`) | 2026-12-13 |
