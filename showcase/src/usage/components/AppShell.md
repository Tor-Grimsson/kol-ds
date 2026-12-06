# AppShell

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Real-world usages found:** 7 across 7 files in 4 apps
- **Weighted inbound:** 21★ across 7 edges — 7×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/document/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/layouts/studio.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/pages/not-found.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/components/Shell.jsx` |
| 3 | 1 | `kol-chess/src/Shell.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-kerner/src/App.jsx` |
| 3 | 1 | `kol-website/apps/record/src/App.jsx` |

## Import

```jsx
import { AppShell } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-branding/apps/document/src/App.jsx`:

```jsx
<AppShell items={APP_ITEMS} currentPath={current} onNavigate={navigate}>
      {/* the pages carry their own `.kol-page` inset, so no PageShell here; the same tabs header; the TOC is the DS rail */}
      <TabsHeader />
```

From `kol-chess/src/Shell.jsx`:

```jsx
<AppShell
      items={NAV_ITEMS}
      bottomItems={BOTTOM_ITEMS}
      logomark={LOGOMARK}
      currentPath={pathname}
      onNavigate={navigate}
      settingsPath="/settings"
      settingsKey=","
      touch="drawer"
      navKeys
    >
      <Outlet />
```

From `kol-foundry/tools/kol-kerner/src/App.jsx`:

```jsx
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

From `kol-website/apps/record/src/App.jsx`:

```jsx
<AppShell appName="Record" logomark={{ svgUrl: recordMark, title: 'Record' }} items={NAV_ITEMS} bottomItems={bottomItems}
        currentPath={pathname} onNavigate={(path) => (ACTIONS[path] ? ACTIONS[path]() : navigate(path))}
        pageWash={pathname === '/' ? undefined : 'var(--kol-fg-02)'}>
        <Outlet />
```

From `kol-branding/apps/studio/src/pages/not-found.jsx`:

```jsx
<AppShell>
      <section className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-32 text-center">
        <p className="font-mono text-sm text-subtle-foreground">404</p>
        <h1 className="text-3xl font-medium">This page isn’t in the toolkit.</h1>
        <p className="text-muted-foreground">Press ⌘K to search, or head back home.</p>
        <Button asChild>
          <Link to="/">Back to Studio</Link>
        </Button>
      </section>
    </AppShell>
```
