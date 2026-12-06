# PageShell

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Real-world usages found:** 5 across 5 files in 2 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-branding, kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand-hub/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand-lab/src/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckEditor.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-kerner/src/App.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-kerner/src/pages/Settings.jsx` |

## Import

```jsx
import { PageShell } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-branding/apps/brand-hub/src/App.jsx`:

```jsx
<PageShell mode="fixed">
      <MediaLibrary variant="explorer" {...media.props} {...tool.props} settings={view} onSettingsChange={setView} prefix={prefix} onPrefix={setPrefix} className="gap-10" />
```

From `kol-foundry/tools/kol-kerner/src/pages/Settings.jsx`:

```jsx
<PageShell mode="fixed">
      <SettingsScaffold themeToggle={<ThemeToggle />
```

From `kol-branding/apps/brand-lab/src/App.jsx`:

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

From `kol-foundry/tools/kol-kerner/src/App.jsx`:

```jsx
<PageShell mode="scroll">{el}</PageShell>

export default function App() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  return (
    <AppShell
      items={ITEMS}
      bottomItems={SETTINGS}
      logomark={{ svgUrl: foundryMark, title: 'Foundry' }}  // kol-icons identity/foundry (0.67.0), the app-icon pick
      currentPath={pathname}
      onNavigate={(to) => navigate(to)}
      pageWash="var(--kol-fg-02)"
      settingsPath="/settings"
      settingsKey=","
      navKeys
      touch="bar"
    >
      <Routes>
        <Route path="/" element={<Home />
```
