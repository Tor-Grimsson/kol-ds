# Kbd

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding`
- **Real-world usages found:** 22 across 9 files in 1 apps
- **Weighted inbound:** 29★ across 9 edges: 1×5★ · 8×3★
- **Used in:** kol-branding
- **Drawn by:** DocsRail, Input, KbdKeys, MarkdownBody, SettingsSections, ShellContentWidthContext, ShellFullHeightContext, ShellLayout, ShellNavCollapsedContext, ShellSearchScopeContext, which reach kol-chess, kol-chrome-vcap, kol-foundry, kol-fxr, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 13 | `kol-branding/apps/brand/src/studiolab/components/layout/command-palette.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/layout/sidebar-nav.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/backgrounds/background-controls.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/colors/palette-toolbar.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/icons/icon-search.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/layout/search-trigger.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/layout/shortcuts-dialog.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/typography/font-filters.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/typography/pairing-studio.jsx` |

## Import

```jsx
import { Kbd } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/colors/palette-toolbar.jsx`:

```jsx
<Kbd className="border-transparent bg-primary-foreground/15 text-primary-foreground">
          {t("colors.toolbar.space")}
        </Kbd>
      </Button>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" onClick={undo} disabled={!canUndo} aria-label={t("common.undo")}>
            <Undo2 />
```

From `kol-branding/apps/brand/src/studiolab/components/layout/command-palette.jsx`:

```jsx
<Kbd>⌥</Kbd>
                  <Kbd>T</Kbd>
                </CommandShortcut>
              </CommandItem>
              {hasSidebar ? (
                <CommandItem
                  value={`sidebar collapse expand rail ${t("nav.collapse")} ${t("nav.expand")}`}
                  onSelect={() => run(toggleCollapsed)}
                >
                  {collapsed ? <PanelLeftOpen />
```

From `kol-branding/apps/brand/src/studiolab/components/layout/command-palette.jsx`:

```jsx
<Kbd>T</Kbd>
                </CommandShortcut>
              </CommandItem>
              {hasSidebar ? (
                <CommandItem
                  value={`sidebar collapse expand rail ${t("nav.collapse")} ${t("nav.expand")}`}
                  onSelect={() => run(toggleCollapsed)}
                >
                  {collapsed ? <PanelLeftOpen />
```

From `kol-branding/apps/brand/src/studiolab/components/layout/command-palette.jsx`:

```jsx
<Kbd>?</Kbd>
                </CommandShortcut>
              </CommandItem>
            </CommandGroup>
            {/* Last on purpose: its value always contains the whole query, and cmdk keeps groups in
            source order, so anywhere earlier it would be picked over real matches. */}
            {typed && open ? <IconCommands query={query} onDone={() => setOpen(false)} />
```

From `kol-branding/apps/brand/src/studiolab/components/typography/font-filters.jsx`:

```jsx
<Kbd className="absolute top-1/2 right-2 -translate-y-1/2">F</Kbd>
          )}
        </div>
        <Select value={filters.sort} onValueChange={(value) => setFilters({ sort: value })}>
          <SelectTrigger className="w-32 shrink-0" aria-label="Sort fonts">
            <SelectValue />
```
