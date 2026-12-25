import { useEffect, useState } from 'react'
import ToggleGroup from '../molecules/ToggleGroup.jsx'
import MediaTile from '../molecules/MediaTile.jsx'
import NavRow from '../molecules/NavRow.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'

/**
 * WindowAssets — The editor's Assets window. the editor's Assets window, from kol-fxr's `editor/shell/windows/WindowAssets.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.7): Logos with the list and grid views (list by default), a press hands the logo to
 * the host; then Images, the host's first images as tiles, a press hands the image to the host. Images is not drawn
 * while it loads empty or fails.
 *
 * @param {Object[]} logos  [{ name, logo (a node, filling its box) }]
 * @param {Function} onLogo  (name)
 * @param {Function} loadImages  (signal) → Promise<[{ key, src, name }]>, the host's media client
 * @param {Function} onImage  (image)
 */
const VIEWS = [['list', 'list-bullet', 'List view'], ['grid', 'grid', 'Grid view']]
const Title = ({ children, actions }) => (
  <div className="flex h-6 items-center justify-between">
    <h3 className="kol-ui-section text-surface-on-primary">{children}</h3>
    {actions}
  </div>
)

function ImageThumbs({ loadImages, onImage }) {
  const [state, setState] = useState({ status: 'loading', items: [] })
  useEffect(() => {
    const ac = new AbortController()
    loadImages(ac.signal)
      .then((items) => setState({ status: 'ready', items }))
      .catch((e) => { if (e.name !== 'AbortError') setState({ status: 'error', items: [] }) })
    return () => ac.abort()
  }, [loadImages])
  if (state.status === 'error' || (state.status === 'ready' && !state.items.length)) return null
  return (
    <section className="flex flex-col gap-2" data-assets-images>
      <Title>Images</Title>
      {state.status === 'loading' ? <p className="kol-ui-help text-oq-64">Loading…</p> : (
        <div className="grid grid-cols-3 gap-2">
          {state.items.map((o) => (
            <MediaTile variant="pick" key={o.key} onClick={() => onImage?.(o)}
              preview={<img src={o.src} alt="" loading="lazy" />} name={o.name} />
          ))}
        </div>
      )}
    </section>
  )
}

export default function WindowAssets({ logos = [], onLogo, loadImages, onImage, onClose }) {
  const [view, setView] = useState('list')
  const logo = (node, cls) => <span className={`block text-surface-on-primary ${cls}`}>{node}</span>
  return (
    <PopoverPanel variant="window" title="Assets" name="assets" onClose={onClose}>
      <section className="flex flex-col gap-2" data-assets-logos>
        <Title actions={<ToggleGroup ariaLabel="View" value={view} onChange={setView} options={VIEWS.map(([v, icon, label]) => ({ value: v, icon, ariaLabel: label }))}/>}>Logos</Title>
        {view === 'grid' ? (
          <div className="grid grid-cols-2 gap-2">
            {logos.map((l) => (
              <MediaTile variant="pick" key={l.name} onClick={() => onLogo?.(l.name)}
                preview={<span className="flex size-full bg-ui-field p-3">{logo(l.logo, 'h-full w-full')}</span>} name={l.name} />
            ))}
          </div>
        ) : (
          <div className="-mx-2 flex flex-col">
            {logos.map((l) => (
              <NavRow size="xs" key={l.name} onClick={() => onLogo?.(l.name)} data-logo={l.name}
                label={<span className="flex items-center gap-2">{logo(l.logo, 'h-4 w-6 shrink-0')}<span className="truncate font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[12px] leading-[16px]">{l.name}</span></span>} />
            ))}
          </div>
        )}
      </section>
      {loadImages && <ImageThumbs loadImages={loadImages} onImage={onImage} />}
    </PopoverPanel>
  )
}
