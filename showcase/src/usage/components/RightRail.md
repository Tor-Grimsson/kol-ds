# RightRail

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** shell
- **Real-world usages found:** 16 across 11 files in 4 apps
- **Weighted inbound:** 35★ across 11 edges — 2×4★ · 9×3★
- **Used in:** kol-atlas, kol-fxr, kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Docs.jsx` |
| 3 | 1 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 1 | `kol-fxr/src/docs/DocsPage.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/tune/TuneMode.jsx` |
| 3 | 1 | `kol-hq/apps/site/src/App.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/WorkshopChrome.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx` |

## Import

```jsx
import { RightRail } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<RightRail title={<span onDoubleClick={renameSlide} data-slide-title>{slide.name || `Slide ${active + 1}`}</span>}>
                <DeckSections ed={ed} />
```

From `kol-hq/apps/site/src/App.jsx`:

```jsx
<RightRail
      toc={headings}
      activeId={activeId}
      related={(meta?.related ?? []).map((r) => ({ id: r.to, label: r.label, href: r.to }))}
      actions={actions}
      topTags={topTags}
      tags={meta?.tags ?? []}
      renderTag={(tag) => <TagPath tag={tag} />
```

From `kol-website/apps/web/src/components/workshop/WorkshopChrome.jsx`:

```jsx
<RightRail
      toc={headings}
      activeId={activeId}
      related={related}
      actions={actions}
      icon={Icon}
    />
```

From `kol-atlas/apps/website/src/site/pages/Docs.jsx`:

```jsx
<RightRail toc={toc} markdown={markdown} />
```

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<RightRail variant="labs" title={railTitle(layer)} meta={presetLabel} tabs={tabs} tab={current} onTab={setTab}>
          {layer && (layer.type === 'photo' || layer.loopGroup === 'paratype') && (
            <div className="flex flex-col gap-2 px-4 pb-3 empty:hidden">
              {layer.type === 'photo' ? <EffectChips layer={layer} />
```
