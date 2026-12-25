import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ContentMedia, ContentText } from '@kolkrabbi/kol-component'

const W = { upright: 240, row: 360 }
const PAUSE = 400
const PRESS = 400
const isGraphic = (file = '') => /\.(svg|png)$/i.test(file)

/**
 * LinkPreview — A card that shows where links go. A card that shows where a link goes when you point at it.
 *
 * It watches every link under `root`: pointing at one for a moment, or holding it on a touch screen, opens the card under
 * it, or over it when there is no room. Leaving, scrolling or Escape closes it.
 *
 * @param {Object} [root] a ref to the part of the page whose links it watches; unset, the whole page
 * @param {Function} cardFor `(link)` returns `{ href, title, text, site, image, graphic, variant }`, or nothing for no card; `variant: 'row'` sets the picture left of the words, unset it stands over them
 * @param {string} [links] a selector for the links it watches; unset, the links in an article sheet (`.kol-sheet`)
 * @param {Object} [bounds] a ref to a box the card stays inside; unset, the window
 */
export default function LinkPreview({ root, cardFor, links = '.kol-sheet a[href]', bounds }) {
  const [card, setCard] = useState(null)
  const timer = useRef(null)
  const over = useRef(false)
  const box = useRef(null)
  const [at, setAt] = useState(null)

  useLayoutEffect(() => {
    if (!card || !box.current) { setAt(null); return }
    const b = bounds?.current?.getBoundingClientRect() ?? { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight }
    const w = box.current.offsetWidth, h = box.current.offsetHeight, r = card.link
    const left = Math.min(Math.max(b.left + 8, r.left), b.right - w - 8)
    const top = r.bottom + 8 + h <= b.bottom - 8 ? r.bottom + 8 : Math.max(b.top + 8, r.top - 8 - h)
    setAt({ left, top })
  }, [card, bounds])

  useEffect(() => {
    const el = root?.current ?? document
    const clear = () => { clearTimeout(timer.current); timer.current = null }
    const close = () => { clear(); setCard(null) }
    const linkOf = (t) => t.closest?.(links)
    const inNotes = (a) => a.closest('ol.fns')
    const open = (a) => {
      const data = cardFor(a)
      if (!data) return
      setCard({ ...data, link: a.getBoundingClientRect() })
    }
    const onOver = (e) => {
      const a = linkOf(e.target)
      if (!a || inNotes(a) || e.pointerType === 'touch') return
      clear()
      timer.current = setTimeout(() => open(a), PAUSE)
    }
    const onOut = (e) => {
      const a = linkOf(e.target)
      if (!a) return
      clear()
      setTimeout(() => { if (!over.current) setCard(null) }, 120)
    }
    let press = null
    const onDown = (e) => { const a = linkOf(e.target); if (!a || e.pointerType !== 'touch' || inNotes(a)) return; press = setTimeout(() => { open(a); a.dataset.held = '1' }, PRESS) }
    const onUp = () => { clearTimeout(press); press = null }
    const onClick = (e) => { const a = linkOf(e.target); if (a?.dataset.held) { delete a.dataset.held; e.preventDefault() } else if (!e.target.closest('[data-link-card]')) setCard(null) }
    const onKey = (e) => { if (e.key === 'Escape') close() }
    el.addEventListener('pointerover', onOver)
    el.addEventListener('pointerout', onOut)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointerup', onUp)
    document.addEventListener('click', onClick, true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', close, true)
    return () => {
      el.removeEventListener('pointerover', onOver); el.removeEventListener('pointerout', onOut)
      el.removeEventListener('pointerdown', onDown); el.removeEventListener('pointerup', onUp)
      document.removeEventListener('click', onClick, true); window.removeEventListener('keydown', onKey); window.removeEventListener('scroll', close, true)
      clear()
    }
  }, [root, cardFor, links])

  if (!card) return null
  const row = card.variant === 'row'
  return (
    <a
      ref={box}
      href={card.href}
      data-link-card
      onPointerEnter={() => { over.current = true }}
      onPointerLeave={() => { over.current = false; setCard(null) }}
      className={`fixed z-[var(--kol-z-tooltip,60)] overflow-hidden rounded-[var(--kol-menu-r,var(--kol-radius-12))] bg-[var(--kol-menu-bg,var(--kol-surface-primary))] no-underline shadow-[var(--kol-menu-shadow,var(--kol-shadow-float))] ${row ? 'flex' : 'block'}`}
      style={{ width: row ? W.row : W.upright, left: at?.left ?? 0, top: at?.top ?? 0, visibility: at ? 'visible' : 'hidden' }}
    >
      {card.image && (
        <div className={row ? 'w-28 shrink-0' : undefined}>
          <ContentMedia ratio={row ? '1 / 1' : '16 / 9'} radius={false} className={card.graphic ? 'bg-fg-04' : ''}>
            <img src={card.image} alt="" className={`block size-full ${card.graphic ? '!object-contain p-[6%]' : 'object-cover'}`} />
          </ContentMedia>
        </div>
      )}
      <ContentText
        variant="article"
        title={card.title}
        body={card.text || null}
        date={card.site || null}
        gap={8}
        titleClass="kol-mono-12 text-emphasis"
        bodyClass={`kol-mono-12 text-body ${row ? 'line-clamp-2' : 'line-clamp-3'}`}
        dateClass="kol-helper-10 text-meta uppercase tracking-wider"
        className={`p-3 ${row ? 'min-w-0 flex-1' : ''}`.trim()}
      />
    </a>
  )
}
