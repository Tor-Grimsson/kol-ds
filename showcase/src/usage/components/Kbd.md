# Kbd

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-hq`
- **Real-world usages found:** 23 across 10 files in 2 apps
- **Weighted inbound:** 31★ across 10 edges — 1×4★ · 9×3★
- **Used in:** kol-branding, kol-hq
- **Drawn by:** Button, DocsCopyPage, DocsHome, DocsRail, DocsSearchField, DocsTopRail, InlineAddRow, KbdKeys, SearchInput, SettingsSections, ShellContentWidthContext, ShellFullHeightContext and 4 more, which reach kol-atlas, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 13 | `kol-branding/apps/brand/src/studiolab/components/layout/command-palette.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/layout/sidebar-nav.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/backgrounds/background-controls.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/colors/palette-toolbar.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/icons/icon-search.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/layout/search-trigger.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/layout/shortcuts-dialog.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/typography/font-filters.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/typography/pairing-studio.jsx` |
| 3 | 1 | `kol-hq/apps/site/src/card-blocks.jsx` |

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

From `kol-hq/apps/site/src/card-blocks.jsx`:

```jsx
<Kbd key={i} aria-hidden={false}>{w}</Kbd>))}
    </span>
  )
}

export const cardBlocks = {
  table: (block, { file, key }) => {
    if (!isCard(file) || !/^keys\b/i.test(block.headers[0] ?? '')) return null
    return (
      <div className="max-w-[var(--kol-content-panel)]">
        <Table
          variant="simple"
          columns={block.headers.map((header, i) => ({ accessor: `c${i}`, header, className: i === 0 ? 'kol-doc-table-token' : 'kol-doc-table-copy' }))}
          rows={block.rows.map((row, r) => ({ id: r, ...Object.fromEntries(row.map((c, i) => [`c${i}`, cell(c, `${key}-${r}-${i}`)])) }))}
          className="kol-doc-table"
        />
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
