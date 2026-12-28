# RightRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-fxr` `used-by/kol-hq` `used-by/kol-website`
- **Real-world usages found:** 14 across 9 files in 3 apps
- **Weighted inbound:** 29★ across 9 edges: 2×4★ · 7×3★
- **Used in:** kol-fxr, kol-hq, kol-website
- **Drawn by:** DocumentationReader

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/tune/TuneMode.jsx` |
| 3 | 1 | `kol-hq/apps/site/src/App.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/WorkshopChrome.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx` |

## Import

```jsx
import { RightRail } from '@kolkrabbi/kol-shell'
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
      icon={IconLoader}
    />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<RightRail
          variant="labs"
          title={`Step ${editing + 1}`}
          meta={stepLabel(steps[editing] ?? {}, editing)}
          actions={<Button iconOnly="arrow-left" aria-label="Back to Morph" onClick={endEdit}/>
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<RightRail variant="labs" title="Morph" meta={morph.fileName} tabs={modeTabs(blocked)} tab={mode} onTab={(v) => !blocked[v] && setMorph({ mode: v })}>
          <LabeledControlSection variant="editor">
            <LabeledControl horizontal label="Type">
              <MenuDropdown fused={false} className="min-w-0 flex-1" value={type} options={MODE_TABS} onChange={(t) => loadMorphPreset(firstMorphPreset(t))} />
```
