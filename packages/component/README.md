# @kolkrabbi/kol-component

The KOL design-system component library: atoms through organisms. Components emit canonical `kol-*` classes; their styling lives in [`@kolkrabbi/kol-theme`](https://www.npmjs.com/package/@kolkrabbi/kol-theme).

## Install

```sh
npm i @kolkrabbi/kol-component @kolkrabbi/kol-theme
# react, react-dom are peers; react-router-dom is an optional peer (some components)
```

Requires a **Vite + Tailwind v4** app and the theme CSS imported (see the theme package).

## Tailwind v4 consumers

Tailwind skips `node_modules` when scanning, so point it at this package's source, otherwise the utility classes inside the components never generate and layouts collapse:

```css
@source "../node_modules/@kolkrabbi/kol-component/src";
```

## Use

```jsx
import { Button, Tag, Badge, ControlSlider, MenuDropdown, Table } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

<Button variant="inverse" iconLeft="plus">New</Button>
<Badge variant="success">Active</Badge>
```

Atoms (Button, Input, ControlSlider, Toggle\*, …), molecules (MenuDropdown, Tag, Badge, Modal, Popover, …), primitives (Accordion, Carousel, CodeBlock, Image, …), an organism (Table), graphics, and hooks (`useReveal`, `useScrollSpy`). See the [usage reference](https://github.com/Tor-Grimsson/kol-ds/tree/main/docs/usage) for real examples of each.

### Deep imports: skip the barrel, skip the peers

The barrel (`import { Button } from '@kolkrabbi/kol-component'`) statically imports the whole tree, so building against it requires every organism peer (`framer-motion`, `gsap`, `hls.js`) even if you render none of them: module resolution happens before tree-shaking. Consumers that want a slice import the file directly and only its own chain resolves:

```jsx
import Button from '@kolkrabbi/kol-component/atoms/Button'
import Modal from '@kolkrabbi/kol-component/molecules/Modal'
import useReveal from '@kolkrabbi/kol-component/hooks/useReveal'
```

**Search.** `useSearch(model, { address, keep, recent, row })` wires kol-search's `createSearch` to the surfaces: spread
`field` on `HomeRail`, `bar` on an `Input`, `results` on kol-shell's `CatalogSearch`, and use `top` and `allRow` for
`CommandOverlay`. With `live` the results follow the typing. A `SearchPopover` filter row with `onPick` runs it in place of
opening a menu.

**CodeBlock.** Long code is folded and fades out toward its foot, Show more over the fade. `fold` takes the number of
lines it folds at, `foldLabel` names the button.

Subpaths: `./atoms/*`, `./molecules/*`, `./organisms/*`, `./utilities/*` (`.jsx`) and `./hooks/*` (`.js`). Most files default-export their component; multi-part families (`Modal`, `MenuItem`, `Accordion`) export named: mirror whatever the barrel re-exports. The barrel stays for showcase-style consumers that want everything.
