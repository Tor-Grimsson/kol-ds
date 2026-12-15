# Link

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-hq` `used-by/kol-website`
- **Real-world usages found:** 310 across 125 files in 6 apps
- **Weighted inbound:** 420★ across 125 edges — 12×5★ · 21×4★ · 92×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-foundry, kol-hq, kol-website
- **Drawn by:** CategoryPage, DocsCards, DocumentationReader, ExhibitLinkCard, ExhibitSidebar, ExitPreview, PageHero, RailFind, ResultRow, ShellContentWidthContext, ShellFullHeightContext, ShellLayout and 10 more, which reach kol-fxr, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 13 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/library/library-sidebars.components.jsx` |
| 5 | 13 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/library/library-sidebars.components.jsx` |
| 5 | 8 | `kol-website/apps/web-cli/src/versions/f/pages.jsx` |
| 5 | 5 | `kol-website/apps/web-cli/src/versions/c/parts.jsx` |
| 5 | 3 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/library/library-fontinuse-list.components.jsx` |
| 5 | 3 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/library/library-fontinuse.components.jsx` |
| 5 | 3 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/library/library-list.components.jsx` |
| 5 | 3 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/library/library-fontinuse-list.components.jsx` |
| 5 | 3 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/library/library-fontinuse.components.jsx` |
| 5 | 3 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/library/library-list.components.jsx` |
| 5 | 3 | `kol-website/apps/web/src/routes/NotFound.jsx` |
| 5 | 3 | `kol-website/apps/web-cli/src/versions/f/index.jsx` |
| … | | _113 more_ |

## Import

```jsx
import { Link } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/manual/src/sections/Home.jsx`:

```jsx
<Link to={s.path} aria-label={`${s.n} ${s.title}`} tabIndex={i === front ? 0 : -1} className="relative block size-full outline-none">
              <Layer layer={ART[s.id][2]} />
```

From `kol-branding/apps/brand/src/studiolab/components/accessibility/palette-vision-results.jsx`:

```jsx
<Link to="/colors" className="self-end text-xs text-muted-foreground underline-offset-4 hover:underline">
        Edit the palette in Color Studio
      </Link>
```

From `kol-chess/src/play/PlayLobby.jsx`:

```jsx
<Link to="/bot" className="text-fg-64 hover:text-fg-96 underline underline-offset-2">
          How the bot works
        </Link>
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/academy/academy-course-card.components.jsx`:

```jsx
<Link to={`/academy/course/${tutorial.slug}`}>
					<div className="academy-course-list-elem-header">
						<img
							className="header-image"
							src={tutorial.headerImage}
							alt={`${tutorial.title} header`}
						/>
```

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<Link className={linkCls} to={to}>{label}</Link>{note ? <span className="text-subtle"> — {note}</span> : null}</li>
    ))}
  </ul>
)

function Home() {
  usePageMeta({ tags: [], related: [] })
  return (
    <Page>
      <DocHeader eyebrow="kol-hq" title="Estate docs" lede="Documentation from across the kol repos, one space per repo." />
```
