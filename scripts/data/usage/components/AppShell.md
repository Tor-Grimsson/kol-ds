# AppShell

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding`
- **Real-world usages found:** 4 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-branding
- **Drawn by:** AppHub, which reach kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/document/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/layouts/studio.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/pages/not-found.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/components/Shell.jsx` |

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

From `kol-branding/apps/brand/src/studiolab/layouts/studio.jsx`:

```jsx
<AppShell withSidebar>
      <StudioTracker />
```
