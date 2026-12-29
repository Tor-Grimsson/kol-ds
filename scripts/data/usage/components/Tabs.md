# Tabs

- **Package:** `@kolkrabbi/kol-terminal`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-branding`
- **Real-world usages found:** 7 across 7 files in 1 apps
- **Weighted inbound:** 21★ across 7 edges: 7×3★
- **Used in:** kol-branding
- **Drawn by:** MobileWork, SignalReference, TerminalHome, which reach kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/accessibility/a11y-workspace.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/colors/color-workspace.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/icons/icon-workspace.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/logo/logo-workspace.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/svg/svg-controls.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/typography/typography-workspace.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/App.jsx` |

## Import

```jsx
import { Tabs } from '@kolkrabbi/kol-terminal'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/icons/icon-workspace.jsx`:

```jsx
<Tabs value={tab} onValueChange={(value) => changeTab(value)} className="min-w-0 gap-6">
        <TabsList aria-label={t("icons.tabs.label")} className="w-full overflow-x-auto sm:w-fit">
          <TabsTrigger value="library">
            <LayoutGrid />
```

From `kol-branding/apps/brand/src/studiolab/components/logo/logo-workspace.jsx`:

```jsx
<Tabs defaultValue="guides" className="min-h-0 flex-1 gap-4">
          <TabsList aria-label={t("logo.views")}>
            <TabsTrigger value="guides">{t("logo.tab.guides")}</TabsTrigger>
            <TabsTrigger value="variants">{t("logo.tab.variants")}</TabsTrigger>
          </TabsList>
          <TabsContent value="guides" className="flex min-h-0 flex-col">
            <SvgPreviewCanvas svg={composed} label={`${brand.name} logo with guides`} />
```

From `kol-branding/apps/brand/src/studiolab/components/svg/svg-controls.jsx`:

```jsx
<Tabs value={shown} onValueChange={setTab} className="gap-4">
```

From `kol-branding/apps/workspace/src/App.jsx`:

```jsx
<Tabs tabs={nav} active={navId(active)} onSelect={select} end={end} />
```

From `kol-branding/apps/brand/src/studiolab/components/accessibility/a11y-workspace.jsx`:

```jsx
<Tabs value={tab} onValueChange={(value) => setTab(value)} className="gap-4">
          <TabsList aria-label={t("a11y.tabs.label")} className="h-auto w-full flex-wrap">
            {tabs
              .filter((item) => advanced || !advancedTabs.includes(item))
              .map((item) => (
                <TabsTrigger key={item} value={item} className="h-auto min-w-fit px-1.5 py-1.5 text-xs">
                  {t(`a11y.tab.${item}`)}
                </TabsTrigger>
              ))}
          </TabsList>
          <TabsContent value="contrast" className="flex flex-col gap-4">
            <A11yColorsPanel />
```
