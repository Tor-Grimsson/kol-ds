# ResizablePanel

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-branding`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/apps/brand/src/studiolab/components/layout/studio-layout.jsx` |

## Import

```jsx
import { ResizablePanel } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/layout/studio-layout.jsx`:

```jsx
<ResizablePanel
          id={panelIds[0]}
          defaultSize="24%"
          minSize="220px"
          className={cn(panelClass, hiddenOnPhone(open, "controls"))}
        >
          <section aria-label={t("studio.pane.controls")} className="flex flex-col gap-4">
            {controls}
          </section>
        </ResizablePanel>
        <ResizableHandle aria-label={t("studio.pane.resizeControls")} onDoubleClick={saveAfterReset} />
```

From `kol-branding/apps/brand/src/studiolab/components/layout/studio-layout.jsx`:

```jsx
<ResizablePanel
          id={panelIds[1]}
          defaultSize={output ? "46%" : "76%"}
          minSize="320px"
          className={cn(panelClass, hiddenOnPhone(open, "preview"))}
        >
          <section
            id={STUDIO_PREVIEW_ID}
            tabIndex={-1}
            aria-label={t("studio.pane.preview")}
            className="flex min-h-0 flex-1 flex-col gap-4 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {preview}
          </section>
        </ResizablePanel>
        {output ? (
          <>
            <ResizableHandle aria-label={t("studio.pane.resizeCode")} onDoubleClick={saveAfterReset} />
```

From `kol-branding/apps/brand/src/studiolab/components/layout/studio-layout.jsx`:

```jsx
<ResizablePanel
              id={panelIds[2]}
              defaultSize="30%"
              minSize="260px"
              className={cn(panelClass, hiddenOnPhone(open, "output"))}
            >
              <section
                id={STUDIO_OUTPUT_ID}
                tabIndex={-1}
                aria-label={t("studio.pane.codeExports")}
                className="flex flex-col gap-4 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {output}
              </section>
            </ResizablePanel>
          </>
```
