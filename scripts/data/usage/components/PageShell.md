# PageShell

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 4 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** CatalogPage, HubDev, SettingsScaffold, StudioCreate, StudioCreateAction, StudioDetail, which reach kol-chess, kol-chrome-vcap, kol-foundry, kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/deck/DeckEditor.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/hub/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/lab/App.jsx` |
| 3 | 1 | `kol-website/apps/media/src/App.jsx` |

## Import

```jsx
import { PageShell } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-branding/apps/brand/src/deck/DeckEditor.jsx`:

```jsx
<PageShell mode="fixed">
      <span ref={edgeRef} aria-hidden="true" className="block h-0" />
```

From `kol-website/apps/media/src/App.jsx`:

```jsx
<PageShell mode="fixed" className="gap-10">
      {library}
      {windows}
    </PageShell>
```

From `kol-branding/apps/brand/src/hub/App.jsx`:

```jsx
<PageShell mode="fixed">
      <MediaLibrary variant="explorer" {...media.props} {...tool.props} settings={view} onSettingsChange={setView} prefix={prefix} onPrefix={setPrefix} className="gap-10" />
```

From `kol-branding/apps/brand/src/lab/App.jsx`:

```jsx
<PageShell className="gap-10 [--kol-page-header-mb:0]">
      <SectionText
        variant="page"
        headline="BRAND LAB"
        actions={(
          <div className="flex items-center gap-10">
            {/* text tabs, not a toggle (review 1, 2026-10-29: no border without his approval) */}
            <TabsRow variant="text" size={12} tracked tabs={GROUPS} value={group} onChange={(g) => go({ group: g })} ariaLabel="Groups" />
```
