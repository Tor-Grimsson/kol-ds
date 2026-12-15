# Dialog

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 6 across 5 files in 2 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** Rich

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/brand/import-css-button.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/colors/palette-import-dialog.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/layout/command-palette.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/layout/shortcuts-dialog.jsx` |

## Import

```jsx
import { Dialog } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<Dialog open={!!g} onClose={onClose} title={g ? `Filter by ${g.label}` : ''}>
```

From `kol-branding/apps/brand/src/studiolab/components/brand/import-css-button.jsx`:

```jsx
<Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t("brand.css.title")}</DialogTitle>
            <DialogDescription>{t("brand.css.description")}</DialogDescription>
          </DialogHeader>
          <Textarea
            value={css}
            onChange={(event) => setCss(event.target.value)}
            aria-label={t("brand.css.label")}
            placeholder={CSS_PLACEHOLDER}
            spellCheck={false}
            className="h-40 font-mono text-xs"
          />
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<Dialog open={open} onClose={onClose} title={title} width={420}>
```

From `kol-branding/apps/brand/src/studiolab/components/colors/palette-import-dialog.jsx`:

```jsx
<Dialog open={open} onOpenChange={onOpenChange}>
```

From `kol-branding/apps/brand/src/studiolab/components/layout/command-palette.jsx`:

```jsx
<Dialog open={open} onOpenChange={setOpen}>
```
