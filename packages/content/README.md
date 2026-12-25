# @kolkrabbi/kol-content

The KOL **content / CMS system** — the two Sanity-driven streams of kolkrabbi.io, `/stack` (blog editorial) and `/work` (portfolio), lifted into one package because they share a content model and version on their own cadence.

Data is **consumer-injected** (portable text / project docs). The shared primitives — `ContentFilters`, `ShellSearchOverlay`, `Avatar`, `Tag` — stay in `@kolkrabbi/kol-component` (core, used by 7–10 consumers); this package depends on them.

## What's in the box

### Stack (blog / editorial)

| Export | What |
| --- | --- |
| `ArticleCard` | blog card family — `size` `hero` / `default` / `mini` |

### Work (portfolio / project)

| Export | What |
| --- | --- |
| `WorkViewToggle` | Shelf ⇄ List view switch. Deprecated 2026-12-20: `ToggleGroup` |
| `WorkCard` | project card (3D-tilt hover), 3 sizes |
| `WorkListItem` | conservative list row |

## Injection + requirements

Components take flat prop bags / adapters — they never fetch. Work items are passed as arrays.

- **CSS** ships in `@kolkrabbi/kol-theme` (`.kol-prose` in `kol-typography.css` + the component sheets, all in the theme aggregate) — this package ships JS only.
- **Vite** consumer; **Tailwind v4** `@source "…/node_modules/@kolkrabbi/kol-content/src"` — Tailwind skips `node_modules` when scanning, so without this line the components' utility classes never generate.
- No auto text-transform — every string renders in its authored case (KOL rule).
