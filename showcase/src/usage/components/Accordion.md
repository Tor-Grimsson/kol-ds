# Accordion

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/sections/blocks/SectionFaq.jsx` |

## Import

```jsx
import { Accordion } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/components/sections/blocks/SectionFaq.jsx`:

```jsx
<Accordion className="mt-0 mb-0">
            {items.map((item, i) => (
              <AccordionPanel
                key={i}
                title={item.q}
                meta={item.meta}
                {...(singleOpen
                  ? { open: open === i, onToggle: (next) => setOpen(next ? i : null) }
                  : { defaultOpen: defaultOpen === i })}
              >
                {item.a}
              </AccordionPanel>
            ))}
          </Accordion>
```
