# PageShell

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/hub/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/lab/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckEditor.jsx` |

## Import

```jsx
import { PageShell } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-branding/apps/brand/src/hub/App.jsx`:

```jsx
<PageShell mode="fixed">
      <MediaLibrary variant="explorer" {...media.props} {...tool.props} settings={view} onSettingsChange={setView} prefix={prefix} onPrefix={setPrefix} className="gap-10" />
```

From `kol-branding/apps/brand/src/lab/App.jsx`:

```jsx
<PageShell className="gap-10 [--kol-page-header-mb:0]">
      <PageHeader
        title="BRAND LAB"
        actions={(
          <div className="flex items-center gap-10">
            {/* text tabs, not a toggle (review 1, 2026-10-29 — no border without his approval) */}
            <TabsRow variant="text" size={12} tracked tabs={GROUPS} value={group} onChange={(g) => go({ group: g })} ariaLabel="Groups" />
```

From `kol-branding/packages/kol-deck/src/DeckEditor.jsx`:

```jsx
<PageShell mode="fixed">
      <span ref={edgeRef} aria-hidden="true" className="block h-0" />
```
