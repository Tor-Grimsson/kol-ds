# Button

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-hq` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `packages/component/src/atoms/Button.jsx#L47-L60 · packages/theme/kol-components-atoms.css#L205-L241`
- **Real-world usages found:** 672 across 269 files in 9 apps
- **Weighted inbound:** 904★ across 269 edges — 13×5★ · 71×4★ · 185×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-foundry, kol-fxr, kol-hq, kol-mirror, kol-monitor, kol-website
- **Drawn by:** AccountForm, AddLayerButton, AlternativeControlsMock, AppFloatNav, AppItemMenuProvider, AppLanding, AppShell, AudioTile, BentoCard, BrowserTopBar, ButtonGroup, ButtonSplit and 255 more

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 7 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/stories/Button.story.js` |
| 5 | 7 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/stories/Button.story.js` |
| 5 | 4 | `kol-branding/apps/brand/src/studiolab/components/backgrounds/background-output.jsx` |
| 5 | 4 | `kol-branding/apps/brand/src/studiolab/components/export/token-output.jsx` |
| 5 | 4 | `kol-branding/apps/brand/src/studiolab/components/guidelines/guideline-export-panel.jsx` |
| 5 | 3 | `kol-branding/apps/brand/src/studiolab/components/canvas/svg-preview-canvas.jsx` |
| 5 | 3 | `kol-branding/apps/brand/src/studiolab/components/social/social-pack-picker.jsx` |
| 5 | 3 | `kol-branding/apps/brand/src/studiolab/components/typography/specimen-preview.jsx` |
| 5 | 3 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/account/account-subscription.components.jsx` |
| 5 | 3 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/oauth-buttons.components.jsx` |
| 5 | 3 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/account/account-subscription.components.jsx` |
| 5 | 3 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/oauth-buttons.components.jsx` |
| … | | _257 more_ |

## Import

```jsx
import { Button } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/website/src/site/components/Compare.jsx`:

```jsx
<Button small type="button" aria-expanded={all} onClick={() => setOpen(groups.map(() => !all))}>{expand[all ? 1 : 0]}</Button>}</div>
        <div className="ln-t grid items-center px-6 py-4" style={cols}><span />
```

From `kol-branding/apps/brand/src/lab/App.jsx`:

```jsx
<Button size="sm" tone="ghost" onClick={() => setDraft(kolkrabbi)}>Reset</Button>
          </div>
        )}
      />
```

From `kol-atlas/apps/website/src/site/dashboard/Overview.jsx`:

```jsx
<Button solid small href={url('/dashboard/backups')} icon="plus">{O.empty.call}</Button>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div className="flex min-w-0 flex-col gap-3">
              <RunBar className="ln-box" run={O.run(FMT.n(nightsCount(d)))} clock={FMT.time(Math.max(...runs.map((r) => r.finished)))} state={allSigned ? O.runStates[1] : O.notSigned} done={allSigned} />
```

From `kol-atlas/apps/website/src/site/dashboard/parts.jsx`:

```jsx
<Button solid icon="plus" onClick={onCall} className="mt-2">{call}</Button>}
    </div>
  )
}

/* the one thing wrong, said plainly, with the action that fixes it */
export function Fault({ text, children }) {
  return (
    <div role="alert" className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-sm bg-fg-08 px-4 py-3">
      <Icon name="alert-triangle" size={16} className="shrink-0 text-accent-default" />
```

From `kol-atlas/apps/website/src/site/pages/About.jsx`:

```jsx
<Button key={x.items[0]} href={url('/blog')}>{x.items[0]}</Button>)}</div>
          </Section>
        )
        if (!people.length) return <SectionCentered key={g.title} header={<SectionHeader align="Center" title={g.title} />
```
