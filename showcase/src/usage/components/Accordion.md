# Accordion

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-website
- **Drawn by:** AccordionPanel, SectionFaq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionFaq.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/blocks/SectionFaq.jsx` |

## Import

```jsx
import { Accordion } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/foundry/src-c/components/sections/blocks/SectionFaq.jsx`:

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
