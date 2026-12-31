# Session: Stale lockfile failed three deploys

**Date:** 2026-12-31
**Agent:** Claude Fable 5.2 (Grim), on the MBP
**Summary:** The ds-0185 deploys of kol-ds, kol-pulse and kol-vcap failed at install; the lockfile was refreshed.

## Changes Made

### Files Modified
- `pnpm-lock.yaml`: `packages/terminal` now reads kol-theme `>=0.319.0` (was `>=0.300.0`, resolved 0.300.0, now 0.324.0); kol-print 0.3.0 became 0.3.1. 46 diff lines, nothing else moved.

### Features Added/Removed
- None.

## Current State

### Working
- `pnpm install --frozen-lockfile --lockfile-only` passes locally on pnpm 9.15.0.

### Known Issues
- The fix is not pushed, so the three Vercel projects still show Error on ds-0185.
- Cause: `packages/terminal/package.json` got its kol-theme floor raised to 0.319.0 without a lockfile refresh. Vercel installs frozen, so any peer floor bump in a package needs `pnpm install --lockfile-only` in the same change.
- `node_modules` was not reinstalled after the lockfile refresh.
- Vercel warns that `engines.node: ">=18"` overrides the project's 24.x and builds on 26.x.

## Next Steps
1. His push, then the three deploys rebuild.
2. Carried over unchanged: his ruling on the type lab's Tune and Ink switches, three looks in fxr, the Morfx label side.
