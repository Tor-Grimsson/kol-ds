# AppShell

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 6 across 6 files in 3 apps
- **Weighted inbound:** 18★ across 6 edges — 6×3★
- **Used in:** kol-branding, kol-chess, kol-website
- **Drawn by:** AppHub, which reach kol-atlas, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/document/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/layouts/studio.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/pages/not-found.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/components/Shell.jsx` |
| 3 | 1 | `kol-chess/src/Shell.jsx` |
| 3 | 1 | `kol-website/apps/record/src/App.jsx` |

## Import

```jsx
import { AppShell } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-branding/apps/brand/src/document/App.jsx`:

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

From `kol-website/apps/record/src/App.jsx`:

```jsx
<AppShell appName="Record" logomark={{ svgUrl: recordMark, title: 'Record' }} items={NAV_ITEMS} bottomItems={bottomItems}
        currentPath={pathname} onNavigate={(path) => (ACTIONS[path] ? ACTIONS[path]() : navigate(path))}
        pageWash={pathname === '/' ? undefined : 'var(--kol-fg-02)'}>
        <Outlet />
```

From `kol-branding/apps/brand/src/studiolab/pages/not-found.jsx`:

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

From `kol-branding/apps/workspace/src/components/Shell.jsx`:

```jsx
<AppShell
      touch="drawer"
      items={items}
      logomark={{ svgUrl: '/favicon.svg', title: 'Workspace' }}
      currentPath={current ? key(current) : ''}
      onNavigate={navigate}
      railFade={false}
    >
      {children}
    </AppShell>
    <ThemeAtFoot />
```
