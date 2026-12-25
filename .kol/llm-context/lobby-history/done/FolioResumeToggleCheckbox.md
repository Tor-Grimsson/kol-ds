---
component: FolioResumeToggleCheckbox
source: kol-branding/packages/kol-resume/src/components/KitOptions.jsx#L3-L54 (published as @kolkrabbi/kol-resume@0.3.0)
staged: 2026-12-21
status: closed
deps: [Checkbox]
---

# FolioResumeToggleCheckbox

A defect, not a component spec: no published set of KOL packages builds today.

## Purpose
kol-folio 0.17.0 depends on `@kolkrabbi/kol-resume` `^0.3.0`. kol-resume 0.3.0 imports `ToggleCheckbox` from kol-component, which 0.460.0 renamed to `Checkbox`. Every current KOL package (kol-shell 0.177.0, kol-framework 0.91.0, kol-hardware 0.14.0, kol-folio 0.17.0) needs kol-component `>=0.460.0`, so any app that uses kol-folio fails `pnpm build`.

## Evidence
kol-fxr, all KOL packages at latest from npm (kol-component 0.460.0, kol-shell 0.177.0, kol-theme 0.301.0, kol-folio 0.17.0), `pnpm build`:

```
[MISSING_EXPORT] "ToggleCheckbox" is not exported by ".../@kolkrabbi/kol-component@0.460.0/.../src/index.js".
 ╭─[ .../@kolkrabbi/kol-resume@0.3.0/.../src/components/KitOptions.jsx:3:39 ]
 3 │ import { Button, Input, PopoverPanel, ToggleCheckbox, usePopover } from "@kolkrabbi/kol-component";
```

kol-resume's source is kol-branding `packages/kol-resume` (its `repository` field); the copy in kol-ds-ui is retired (`_local/retired/141-brand-packages/resume/`). The source still has `ToggleCheckbox` on lines 3 and 54 and a mention on line 20.

## Fix
1. kol-resume imports `Checkbox` instead and publishes 0.3.1; kol-folio's `^0.3.0` picks it up with no folio release.
2. Worth checking before the publish: any other package that still imports a name kol-component 0.460.0 dropped.

## Why fxr didn't see it sooner
kol-component, kol-shell and kol-theme were linked into kol-fxr's `node_modules` from kol-ds-ui's working source, so the local build passed while a clean install failed. fxr now installs them from npm.

## Resolution
Closed 2026-12-21, **kol-folio 0.18.0**. His call: a blank resume builder is KOL's and ships with folio; kol-resume was only ever his record. kol-resume 0.3.0's source moved from kol-branding into `packages/folio/src/resume/`, exported as `@kolkrabbi/kol-folio/resume` (with `/resume/vite`, `/resume.css` and the `kol-resume-pdf` bin), and kol-folio no longer depends on `@kolkrabbi/kol-resume`. The builder imports `Checkbox`, `ToggleGroup` and `aria-expanded` in place of `ToggleCheckbox`, `ButtonGroup layout="joined"` and `pressed`: no old-name warnings. Every package's kol-component imports checked against its exports: none missing. Folio demo `/resume`, Library and a treatment with Options open: 0 errors, 0 warnings, the Checkbox writes `?pages`.

kol-branding's `apps/brand` moves to `@kolkrabbi/kol-folio/resume` and retires its copy: ticket `ResumeBuilderInFolio-branding`.
