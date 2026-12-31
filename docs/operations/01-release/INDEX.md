---
title: Release pipeline
type: playbook
status: active
created: 2026-07-31
updated: 2026-12-31
audience: internal
description: How to ship a new package version
providers:
  - npm
  - GitHub Actions
  - Changesets
tags:
  - domain/release
  - audience/agency-internal
  - provider/npm
  - pattern/changesets-release
related:
  - "[[02-shipped-packages|shipped packages]]"
  - "[[04-retirements|retirements]]"
  - "[[05-button-move|button move]]"
  - "[[../../documentation/00-overview/09-what-checks-see|what checks see]]"
  - "[[../06-workflows/06-versioning-testing|versioning & testing]]"
  - "[[../06-workflows/05-distribution|distribution]]"
  - "[first publish log](../../../.kol/llm-context/session-log/2026-07-01-first-npm-publish.md)"
---

# The release pipeline

How a change to the KOL packages becomes a new version on npm.

## 0. The live path: direct publish (the ritual since 2026-07, written down 2026-08-14)

The changesets/CI flow below still works and remains the CI alternative, but the
practiced path is a local direct publish. Every wave is the same six moves, **none
skippable**:

1. **Bump with the edit**: same-version/different-content vs npm is the recurring trap.
2. **Write the `CHANGELOG.md` entry: this is part of the publish, not optional.**
   One entry per package per wave, even one sentence. Flag breaking or global-surface
   changes (**token renames, default-value flips, new bare-element rules, moved asset
   paths**) as **BREAKING**: a flipped default is invisible at the call site and silent
   at build time, and it is the class of change that has repeatedly bitten consumers
   (ThemeToggle `icon`→`button`, Pill `size`→`sm`, component 0.28.0's broken publish).
3. **Try it in the apps before the release, and release once.** The apps that take the change run on the local
   packages first; what they turn up is fixed in the same release.
   `node tools/try.mjs fxr` starts an app of another repo on the packages here, with nothing changed in the app; it
   also takes `monitor`, `chess`, `media`, `metric` and `record`, and prints the address. Two releases in one job is a mistake
   (2026-12-29: the apps were tried after the first one, and everything ran twice).
   Then `pnpm validate:render`, **once per job and on his yes**. It opens only the apps the change reaches, in Kolbox
   dark, and measures an app at most once a day after a clean run. A red line stops the release: fix it and run it
   again, and only the app that failed is opened. `--force` and `--every-look` (Classic and light too) are his to
   ask for. Screenshots follow the same rule: Kolbox dark, and only the ones he has to judge.
4. `pnpm publish --no-git-checks` from the package dir. **A publish runs no checks and waits on none** (his ruling 2026-12-31: "if this blocks work because I dont allow checks THEN ITS BROKEN"). `prepublishOnly` left every package that day; it had run `pnpm validate` since 2026-12-06. The checks run when he asks for them.
5. **Verify on the registry**: `npm view @kolkrabbi/kol-<name> version`.
6. **Update [[02-shipped-packages|SHIPPED-PACKAGES.md]]** in the same pass, and where
   the wave answers a lobby ticket, close the ticket with the version cited.

**How often the checks run**, and who runs which: [[../../documentation/00-overview/09-what-checks-see|What checks see]], Running them.

> The changelogs carry a dated **gap note** (0.6.0 → 0.40.0 era shipped without
> entries: that history is in the session logs). The gap is closed as of 2026-08-14;
> a publish without a changelog entry reopens it.

## The mental model

Three actors, each with one job:

- **Changesets**: you write a tiny markdown file declaring *"these packages, this bump, this summary."* It's a pending intent-to-release; nothing is versioned yet.
- **The Version PR**: CI reads pending changesets, bumps `package.json` versions, writes `CHANGELOG.md`s, refreshes the lockfile, and opens a PR with all of that. Merging it is your "yes, cut the release."
- **CI publish**: the merge lands the version bump on `main`; with no changesets left, CI runs `changeset publish`, which pushes anything not already on npm.

```text
edit code → pnpm changeset → push → [CI opens Version PR] → merge PR → [CI publishes] → live on npm
             (you)            (you)                          (you)
```

Repo: `github.com/Tor-Grimsson/kol-ds`, scope: `@kolkrabbi`, workflow: `.github/workflows/release.yml`

## 1. Make your change

Edit code as normal. Nothing release-specific here.

## 2. Add a changeset

From the repo root:

```bash
pnpm changeset
```

Interactive: pick the packages that changed, choose the bump for each (**patch** = fixes/metadata, **minor** = new features, **major** = breaking), and write a one-line summary. This writes a file under `.changeset/`.

- The summary becomes the CHANGELOG entry: write it for a consumer, not for yourself.
- You can hand-author the file instead of the prompt; it's just frontmatter (`"@kolkrabbi/kol-theme": patch`) + a summary body.
- Internal deps bump automatically: config `updateInternalDependencies: patch` means a package that depends on a bumped one gets a patch too.

## 3. Commit & push to main

```text
git add .
git commit -m "Describe the change"
git push
```

The push triggers `release.yml`.

## 4. Merge the "Version Packages" PR

CI sees the pending changeset and opens a PR titled **"Version Packages"** (author: `github-actions`). Open it and confirm it:

- bumps the versions you expect,
- consumes the changeset file (deletes it),
- generates/updates the `CHANGELOG.md`s.

**Merge it.** This is the point of no return: merging is the decision to cut the release.

From the CLI, without leaving the terminal:

```text
gh pr list                             # find the PR number (first column, e.g. #5)
gh pr merge 5 --merge --delete-branch  # merge it; no '#': that's a shell comment
```

- Use **`--merge`** (keep the release commit intact), not `--rebase`. `--squash` also works.
- **`--delete-branch`** removes the throwaway `changeset-release/main` head branch: it does **not** touch `main` (that's the base).
- No number = acts on the current branch's PR. If `gh pr list` opens a pager, quit it with **`q`**.

## 5. CI publishes: automatically

The merge lands the version-bump commit on `main`, which triggers `release.yml` again. This time there are no changesets, so the action runs `pnpm release` (`changeset publish`), which publishes every package whose local version isn't on npm yet, using `NPM_TOKEN`. Private packages are skipped.

You do nothing in this step, just watch the Actions run.

## 6. Verification

0. **Bump [[02-shipped-packages|SHIPPED-PACKAGES.md]]**: the canonical package/version table ships with the batch; update its versions as part of every publish.
1. **Actions run is green**: the second run (the merge commit) succeeded.
2. **Registry has the new version:**
   ```bash
   npm view @kolkrabbi/kol-theme version
   ```
   Brand-new packages/versions can 404 for a minute or two while the registry propagates, not a failure if the publish log said success.
3. **Sync local:** the Version PR commit lives on the remote, so your working tree is one commit behind.
   ```text
   git pull
   ```

## Elsewhere

| Page | What it holds |
|---|---|
| [[01-setup\|Release setup]] | The one-time prerequisites: tokens, repo settings, the CI workflow |
| [[02-shipped-packages\|Shipped packages]] | Every package and its version, updated by this ritual |
| [[03-troubleshooting\|Troubleshooting]] | What breaks, the manual fallback, token maintenance |
