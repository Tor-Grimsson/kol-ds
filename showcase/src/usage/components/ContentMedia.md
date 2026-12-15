# ContentMedia

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Real-world usages found:** 20 across 6 files in 1 apps
- **Weighted inbound:** 20★ across 6 edges — 2×4★ · 4×3★
- **Used in:** kol-website
- **Drawn by:** ContentCard, ContentRow, FullBleedHero, LinkPreview, SectionHero, which reach kol-atlas, kol-branding, kol-chess, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 8 | `kol-website/apps/foundry/src-c/components/content/ContentCard.jsx` |
| 4 | 8 | `kol-website/apps/web/src/components/content/ContentCard.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/content/ContentRow.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/ContentRow.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/blocks/SectionHero.jsx` |

## Import

```jsx
import { ContentMedia } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/foundry/src-c/components/content/ContentCard.jsx`:

```jsx
<ContentMedia ratio={r} {...mediaProps}>{media}</ContentMedia></div>
                  {backFace}
                </div>
              </div>
            ) : (
              <ContentMedia ratio={r} {...mediaProps}>{media}</ContentMedia>
            )}
            {controlNode}
            {controlStartNode}
          </div>
        )}
        {textNode}
      </>
```

From `kol-website/apps/foundry/src-c/components/content/ContentCard.jsx`:

```jsx
<ContentMedia ratio={r} {...mediaProps}>{media}</ContentMedia>
            )}
            {controlNode}
            {controlStartNode}
          </div>
        )}
        {textNode}
      </>
```

From `kol-website/apps/foundry/src-c/components/content/ContentCard.jsx`:

```jsx
<ContentMedia ratio={null} {...mediaProps}>{media}</ContentMedia>
          )}
          {controlNode}
          {controlStartNode}
        </div>
        )}
        {expanded ? (
          <div
            className="flex flex-1 flex-col justify-between overflow-auto"
            style={{ padding: 'var(--kol-pad-card-lg)' }}
          >
            {expandedContent}
          </div>
        ) : textNode}
      </>
```

From `kol-website/apps/foundry/src-c/components/content/ContentCard.jsx`:

```jsx
<ContentMedia ratio={null} {...mediaProps}>{media}</ContentMedia>
            {controlNode}
            {controlStartNode}
          </div>
        )}
        {/* the plate is INVERSE and hidden until hover — `web-card-drawer` owns
          * the reveal so the transition sits with the rest of the chrome */}
        {textNode && <div className="web-card-drawer">{textNode}</div>}
      </>
```

From `kol-website/apps/foundry/src-c/components/content/ContentCard.jsx`:

```jsx
<ContentMedia ratio={null} {...mediaProps}>{media}</ContentMedia>
            {controlNode}
            {controlStartNode}
          </div>
        )}
        {textNode}
        {reveal != null && (
          <div className="web-card-reveal absolute inset-0 flex items-center justify-center p-8 pointer-events-none" style={{ zIndex: 2 }}>{reveal}</div>
        )}
      </>
```
