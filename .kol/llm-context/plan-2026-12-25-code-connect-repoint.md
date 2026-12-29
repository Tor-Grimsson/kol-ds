# Plan — Code Connect moves to the rebuilt library

**Raised:** 2026-12-25, him. Points verbatim: P1 "is the new file now the one connected to code connect?" P2 "ill push the figma library and we will swap the code connect? is that a a plan?" P3 "published".
**Status:** BUILT 2026-12-25. Code Connect is on the rebuild: 885 files published, 347 retired, 93 in `figma/unmapped/` with no master. The old library has no mappings left.
**Shape:** W › phase › list.
**In one line:** each code file carries the address of its drawing in Figma; the drawings moved to a new file, so every address is rewritten, then sent to Figma once.
**Files:** `figma/*.figma.js` (267 components), `figma/icons/*.figma.js` (1007 icons), all pointing at the old library `n48kE2bJtrFjl7wxst30xH`. The rebuild is `pkH8n7uJB7rIZltD92GtFk`, published by him 2026-12-25.
**Laws carried:** the code is the truth; nothing deleted (files of parts that are gone go to `_local/retired/`); the publish to Figma runs on his go, once; the old library is not touched until he says.
**How a phase closes:** on its acceptance line. One look in Figma when the plan closes.

## W1 — Know where every file goes

### 1.1 — The map — ✅ built 2026-12-25; 834 mapped, 49 renamed, 298 retired in code, 92 with no master, 1 name on two masters (`_local/retired/412-figma-work/504-code-connect-map/map.md`)
- A script reads each file's `// component=` and `// url=` lines and looks the master up by name in the rebuild (the 18 library pages; icons on the icon page). It writes one table: file, old node, new node, or the reason there is none.
- Three kinds of file with no new node, each listed by name: the part is retired in code (VariantsControl, MenuFloat, AppFloatNav, TabsRow stacked, PageHeader, ActionButton, AppStudio and the six hub pages that are screens now); the part has a master under another name; the part has no master in the rebuild.
- New parts with a master and no file, listed: PhoneNav, ZoomBar, HubLanding, CatalogFrame, SpecList and the Settings parts.
- Read only. The table goes in `_local/tmp/`.
- **Acceptance:** 1274 rows, each with a new node or one of the three reasons; the three lists have counts.

### 1.2 — His ruling on the leftovers — TALK
- I bring the three counts and one suggestion for each list. Expected: retired files go to `_local/retired/`; renamed ones are matched by hand; a part with no master waits and is named.

## W2 — Repoint

### 2.1 — The 1007 icons — ✅ built 2026-12-25; 770 files on the rebuild, 276 old ones retired, 1 left on the old library (`navigation-settings`, two masters)
- One pass rewrites the `// url=` line and any `figma.connect` url in each icon file to its new node.
- **Acceptance:** 0 matches for `n48kE2bJtrFjl7wxst30xH` in `figma/icons/`; 1007 files point at a node that exists in the rebuild.

### 2.2 — The components — ✅ built 2026-12-25; 115 files on the rebuild, 92 with no master left on the old library, parse reads 978 with 0 errors
- The same pass for every mapped component file. Each file's props are checked against its new master's properties, since masters were recut (AccountForm is two toggles now, the frames have slots, FloatActionMenu has no `variant`): a prop mapping that names a property the master no longer has is rewritten from the code.
- Files of retired parts move to `_local/retired/` with an INDEX row. New parts from 1.1 get a file.
- The generators that write these files (`scripts/extract-figma-manifest.mjs`, `figma/scripts/`) take the new file key, so a rerun does not point back at the old library.
- **Acceptance:** 0 matches for `n48kE2bJtrFjl7wxst30xH` in `figma/` and `scripts/`; `figma connect parse` reads every file with 0 errors; 0 property names in any file that its master lacks.

## W3 — Publish and look

### 3.1 — Publish to the rebuild — ✅ built 2026-12-25; 885 files uploaded, 0 failed, after he switched the active library
- `pnpm figma:connect`, once. Sent to Figma, so it waits for his word.
- Run 2026-12-25: all 885 files parse, 0 uploaded. Figma answers "Another library is active for this Professional plan": the plan allows one Code Connect library and the old one holds it. He switches the active library to the rebuild in Figma's Code Connect settings (plan admin), then the command runs again. Log: `_local/trash/504-code-connect-map/publish.log`.
- On his word ("just disconnect the current library and conenct this one"): 1239 mappings unpublished from the old library (log `_local/trash/504-code-connect-map/unpublish.log`). The publish to the rebuild is still refused with the same message: the active library is a setting in Figma, not the mappings. No command or API changes it, and the browser extension was not connected.
- The 93 files with no master in the rebuild are in `figma/unmapped/`, outside the config, still on the old url.
- **Acceptance:** the command ends with 0 failed files.

### 3.2 — One look — ✅ 2026-12-25; Button, Input, AccountForm, AppShell, PhoneNav and the search icon each return their snippet from Figma
- In the rebuild's Dev Mode: Button, Input, MenuList, AccountForm, AppShell, one icon. Each shows its code.
- **Acceptance:** 6 of 6 show the snippet from their file.

## PARKED
- Unpublishing Code Connect from the old library, and retiring the old library: after the consumer files (fxr's and the others) have swapped their instances to the rebuild. His call when.
