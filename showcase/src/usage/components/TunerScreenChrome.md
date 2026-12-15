# TunerScreenChrome

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/tune/TunerScreen.jsx` |

## Import

```jsx
import { TunerScreenChrome } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/tune/TunerScreen.jsx`:

```jsx
<TunerScreenChrome
      name={form.name} failed={failed} savedAgo={saved ? ago(saved) : null}
      formMenuRef={fileAt} formMenuOpen={fileOpen} onFormMenu={() => setFileOpen((o) => !o)}
      left={left} right={right} onHideLeft={() => setLeft(false)}
      tab={s ? tab : null} tabs={TABS} onTab={setTab}
      source={source} onReplace={replace} onLibrary={() => setLibraryOpen(true)}
      rolls={s && <SystemRolls values={s.gen} onPick={(n) => store.set((t) => ({ gen: systemWrite(t.gen, 'random', n) }))} />
```
