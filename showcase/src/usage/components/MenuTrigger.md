# MenuTrigger

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 4 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/nav/MenuBar.jsx` |
| 3 | 1 | `kol-fxr/src/editor/play/Present.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/HomeRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/PopoverEffect.jsx` |

## Import

```jsx
import { MenuTrigger } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/play/Present.jsx`:

```jsx
<MenuTrigger chevron aria-haspopup="menu" className="text-[14px]" data-present-title>{currentPresetName || 'Untitled'}</MenuTrigger>
        </span>
        <span className="ml-auto flex items-center gap-4">
          <Tooltip variant="kolbox" asChild label="Account"><span className="flex"><AccountMenu compact initial={(user?.name || user?.email)?.[0]?.toUpperCase() ?? <Icon name="user" size={14} />
```

From `kol-fxr/src/editor/ui/HomeRail.jsx`:

```jsx
<MenuTrigger open={open} size="lg" chevron leading={<Avatar size="24" ring initial={<IconIdentity name="fxr" size={16} className="kol-icon-hairline shrink-0" />
```

From `kol-fxr/src/editor/nav/MenuBar.jsx`:

```jsx
<MenuTrigger key={label} ref={(el) => { refs.current[label] = el }} open={open === label} aria-haspopup="menu" aria-expanded={open === label}
          onMouseDown={(e) => e.preventDefault()} onClick={() => setOpen((o) => (o === label ? null : label))} onPointerEnter={() => { if (open && open !== label) setOpen(label) }}>{label}</MenuTrigger>
      ))}
      {current && <Menu key={open} variant="kolbox" aria-label={open} anchor={refs.current[open]} open onClose={() => setOpen(null)} items={current.items} />
```

From `kol-fxr/src/editor/ui/PopoverEffect.jsx`:

```jsx
<MenuTrigger open={menu === 'type'} icon={icon} chevron onClick={() => setMenu(menu === 'type' ? null : 'type')} disabled={!canType} aria-haspopup="menu" aria-expanded={menu === 'type'} aria-label={`${name}, change effect`}>{name}</MenuTrigger>
    </span>
  )
  const more = <span ref={moreRef} className="inline-flex"><Button variant="kolbox" iconOnly="more" aria-label="More" pressed={menu === 'more'} onClick={() => setMenu(menu === 'more' ? null : 'more')} disabled={!canMore}/>
```
