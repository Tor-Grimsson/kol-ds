# Plan — The Figma library for a small KOL

**Raised:** 2026-12-16, the user, walking the library after the colour cut. Points verbatim in `_local/retired/413-notes-and-plan-drafts/283-figma-notes/notes.md` (20 points). His ruling: *"I think we should be focusing on the basics for showcase, non descript components that have frequent use. following shadcn. once we have that then we can go through each group to build in figma. then when all the components are in we can build the views without problems because all the parts will already be in. but it makes no sense building views without having done the componets. which is what you have been doing."* Then: *"my point with this is that we are trying to maintain 700+ components in code and figma and its just too much, it drifts too quickly and its not managable"*; the second set is design tools, not AI elements; *"we make kolbox default and default secondary, and we dont build secondary, we just build default"*. Earlier drafts: `_local/retired/413-notes-and-plan-drafts/283-figma-notes/plan-draft-1.md`, `plan-draft-2.md`, `plan-draft-3.md`.
**Status:** Parked 2026-12-17: replaced by `plan-2026-12-17-figma-showcase.md` (the showcase in a new file, kolbox only). Was: starts when the code plan closes.
**Shape:** W › phase › list.
**Library:** `n48kE2bJtrFjl7wxst30xH`. Showcase families: `showcase/src/nav/families.js`, doc `docs/documentation/03-components/00-taxonomy.md` § Family.
**Laws carried:** the KOL Figma law (1, 2, 13, 21 above all): the code is the truth; a view is built only from masters. Never delete: removed things go to `_trash`, a saved Figma version before each W. He publishes the library.
**How a phase closes:** on its acceptance line, read from the ledger. When the plan closes: one look, Figma's Core and Tools pages beside the showcase's, kolbox light and dark.

## The cause

The library was never brought level with the code after the components and the showcase changed, and views were built before their parts. With the code cut to kolbox, Core and Tools, Figma keeps those and nothing more, then builds views from them.

## W1 — Kolbox, Core and Tools

### 1.1 — Figma follows
- The `kol-color` collection's default modes become kolbox light and dark; today's Light and Dark modes are renamed classic and kept, not built on.
- Kolbox type: mono and label text turn sans, as the code does, through the type collection.
- **Acceptance:** a new frame in the library draws kolbox without setting a mode; 0 kolbox text layers in mono where the code draws sans.

### 1.2 — Core and Tools in Figma
- Foundations checked against the tokens (spacing, radius, size, type, effects; colours done 2026-12-16); Typography page cut to the code's four markdown sets, no float, no JetBrains.
- Each Core and Tools master measured from the showcase and fixed, renamed or rebuilt; one missing is built. Figma's `Core` and `Tools` pages lay them out like the showcase.
- Masters outside Core and Tools stay where they are, unmaintained, until a view needs them (W2); masters with no code at all go to `_trash`.
- **Acceptance:** every Core and Tools component has one master equal to the code in kolbox light and dark; 0 foundation values that differ from the code.

## W2 — Views

Built only when W1 is done. A view is the Chassis with its slots filled from masters, measured from the live app at 1440×900 and phone. A part a view needs that is not in Core or Tools gets its master then, measured from its code.

### 2.1 — The Chassis arrangements
- Home (Home rail, top bar, list row, content) and a screen (switcher, left rail, canvas, right rail, dock, timeline), desktop and phone, kolbox, as fxr's Home and Editor.
- **Acceptance:** both kolbox modes match fxr by measurement; 0 loose layers.

### 2.2 — Workshop
- All nine (w01 Home to w09 phone nav) rebuilt from the running showcase.

### 2.3 — Media
- v03 Get info (3474:30647 and siblings) and e09 buckets (3277:9570) rebuilt; the rest measured and kept if equal.

### 2.4 — Media's settings screen
- The app has one: `HubSettingsRail` as a window, tabs Settings and Shortcuts, sections from `mediaSettingsSections` (`apps/media/src/App.jsx`). One view is built from it; h02 Settings (3277:9699), h03 Settings, Tags (3277:9717) and e07 Settings rail (3277:9534) go to `_trash` (there is no Tags tab in code).
- **Acceptance:** one settings view on the Media page, equal to the live window in kolbox light and dark.

### 2.5 — Folio
- Library (f01 to f04) measured; Writer (f07 to f09) and Windows (f10, f11) rebuilt.

### 2.6 — Docs
- `↳ Docs` (3409:35108) is empty: its screen list read from the live docs app, then built.

**Acceptance for 3.2 to 3.6:** each view equal to its live screen in kolbox light and dark, desktop and phone; 0 text layers outside an instance except page copy.

## W3 — Clear out and keep level

### 3.1 — Trash, stash and the Typography page
- Typography: `float` out of "Card and float" (2975:17364), the JetBrains Mono specimen (2977:17313) out, markdown sets made the code's four (article, site, research, docs).
- `_stash`: the `_brand-*-2026-12-05` sections out; the empty Collection page out; `_trash` cleared after a saved version "before trash clear".
- **Acceptance:** `_trash` empty; 4 markdown sets; 0 float, JetBrains or `_brand-*`.

### 3.2 — The check and the rule
- The Figma audit gains `no-code` (a master with no export by its name) and `screen-text-dump` (a view body with text outside instances).
- The protocol says: a code change to a component carries its master fix in the same arc; a view is never built from a part that has no checked master.
- **Acceptance:** both checks fail on a throwaway frame and pass on the library.

## PARKED
- Colour cut 3.2: about 30 colours the code sets only inside a part.
