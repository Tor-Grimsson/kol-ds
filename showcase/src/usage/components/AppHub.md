# AppHub

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-branding`
- **Real-world usages found:** 4 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-branding
- **Drawn by:** AppStudio, which reach kol-atlas, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/identity/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/presentation/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/print/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/resume/App.jsx` |

## Import

```jsx
import { AppHub } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-branding/apps/brand/src/identity/App.jsx`:

```jsx
<AppHub app={APP} items={ITEMS} iconComponent={RailIcon} currentPath={path} onNavigate={navigate} homePath="/family" dev={{ tabs: [] }}>
      <div className="h-full overflow-auto">
        {id ? <Identity id={id} />
```

From `kol-branding/apps/brand/src/presentation/App.jsx`:

```jsx
<AppHub
      app={{ name: 'Presentation', logomark }}
      items={ITEMS}
      currentPath={path.startsWith('/decks') ? '/decks' : '/'}
      onNavigate={navigate}
    >
      <Decks {...decks.props} open={open} onOpenChange={onOpenChange} railLeft="var(--kol-shell-rail-width, 48px)" />
```

From `kol-branding/apps/brand/src/print/App.jsx`:

```jsx
<AppHub app={APP} items={[{ icon: 'file', path: '/print', label: 'Print' }]} currentPath={path} onNavigate={(p) => { location.hash = encodeURI(p) }} homePath="/print" dev={{ tabs: [] }}>
      {/* the tool fills the screen: the controls left, the sheets on their desk to the right */}
      <div className="h-dvh min-h-0">
        <PrintStudio studio={studio} logoSvg={logoSvg} meta={meta} markdown={sample} templates={templates} />
```

From `kol-branding/apps/brand/src/resume/App.jsx`:

```jsx
<AppHub app={APP} items={ITEMS} currentPath={pathname} onNavigate={navigate} homePath="/resume/library" dev={{ tabs: [] }}>
      <Routes>
        <Route path="/resume/library" element={<ResumeLibrary />
```
