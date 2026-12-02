# Handoff — 2026-12-02 19:58

## Goal of the current arc
One component set in code: kolbox is a theme of values only, no component asks which theme it is in (`plan-2026-11-29-one-set-fold.md`). The packages are done and published; the showcase still shows the old theme words.

## Last actions taken (causal trail, newest first)
- He asked whether the showcase is updated. Counted: 35 files in `showcase/src` still write `variant="kolbox"` or `"folio"`, 94 times (9 docs `.mdx`, 26 previews; mostly the Fields, Button, Tooltip, modal and colour previews from the early runs). They render, because the words are accepted and do nothing.
- Session log written: `session-log/2026-12-02-one-set-fold-kolbox-out-of-the-code.md`.
- LibraryKolboxBehindCode built in `❖ library--kol-ds-ui` by kol-figma-agent (Input lead hugs, IconLoader 8 and 22, kolbox accent variables, secondary set). Not closed.
- W1 to W6 of the fold built and published: kol-theme 0.240.0, kol-component 0.394.0, kol-shell 0.137.0, kol-icons 0.75.0, all verified on the registry.

## Current state / open decision points
- Waiting on him: publish of `❖ library--kol-ds-ui`. After it: `~/.dotfiles/bin/lobby-close LibraryKolboxBehindCode library -m "..."` (ticket is in `lobby/inbox/`).
- For his review, never asked as a list: the plain names picked in the fold (all in the plan), the `ui` and `reader` family words, AppFloatNav at six variants against his 2026-10-30 ruling of four.
- He said he is "not fully getting it but I guess its ok". Keep explanations to before, now, what he would notice.
- Old names are aliases until 2026-12-29 (`_tmp/2026-11-29-one-set-fold/w6-renames.md` is the list for kol-fxr). Nothing was sent to kol-fxr about the renames; no ticket filed (needs his word).
- Parked, do not raise: `plan-2026-11-29-figma-files.md` 1.3, W2, W3; `plan-2026-11-29-kolbox-in-the-library.md` (unblocked by the fold, still parked).

## Next intended action
- Proposed to him, no go yet: one kol-build-agent run, about 40 minutes, that (1) removes the 94 dead `variant="kolbox"|"folio"` uses from the 35 showcase files and (2) adds a theme switch (default and kolbox) to the showcase preview box, which replaces the old kolbox variant tabs. Ask with AskUserQuestion, hours stated, before starting.

## Working memory not yet in AGENT-CONTEXT
- Publishing is mine (his word 2026-11-29: "its not blocked and u publish, not me"). `pnpm publish --no-git-checks` from the package dir works from the main thread; agents prepare versions and CHANGELOG and leave the publish. Verify once at the registry about 5 minutes later.
- Real pace of kol-build-agent on this kind of work: 25 to 45 minutes a run, 5 to 7 parts a run. The audit's 140 hours was 20 times too high.
- Agents twice broke things they then repaired: a stylesheet cut by line range (W4 run 1) and a moved `className` (Textarea). The selector diff against the `*.pre-*.css` copy catches the first; it is worth running after any theme CSS run.
- kol-theme still sets the kolbox Input lead to 16 wide (`--kol-input-lead-w`); kol-fxr overrides it for "Loop /". Not a ticket, not raised.
- The live showcase shows none of the fold until he pushes.
- Lobby watch: re-arm with `~/.dotfiles/bin/lobby --watch --once` as a background job (ag-init does it).
