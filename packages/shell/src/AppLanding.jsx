import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button, ButtonBase, Carousel, SectionSplit, useMediaQuery, useMobile } from '@kolkrabbi/kol-component'

const wordsOf = (title) => (Array.isArray(title) ? title.filter((t) => typeof t === 'string').join('').replace(/\s+/g, ' ').trim() : title)
const leadOf = (actions, headerAction) => actions.find((a) => a.primary) ?? actions.find((a) => a.label !== headerAction?.label)

const DISPLAY = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'], HEADS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 't1', 't2']
const STEPS = {
  window: (wide) => HEADS.slice(wide ? 2 : 5),
  stage: (wide) => HEADS.slice(wide ? 0 : 3),
  sentence: () => [...DISPLAY, ...HEADS],
}

function useFit(variant) {
  const page = useRef(null), title = useRef(null)
  const fit = () => {
    const p = page.current, t = title.current
    if (!p?.clientHeight) return
    for (const step of STEPS[variant](p.clientWidth >= 768)) {
      t.style.fontSize = `var(--kol-ramp-${step})`
      t.style.lineHeight = variant === 'sentence' ? '1.06' : `var(--kol-ramp-${step}-lh)`
      if (p.scrollHeight <= p.clientHeight && t.scrollWidth <= t.clientWidth) break
    }
  }
  const latest = useRef(fit)
  useLayoutEffect(() => { latest.current = fit; fit() })
  useEffect(() => {
    let on = true
    const box = new ResizeObserver(() => latest.current())
    box.observe(page.current)
    document.fonts.ready.then(() => on && latest.current())
    return () => { on = false; box.disconnect() }
  }, [])
  return [page, title]
}

function Command({ command }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(command) } catch { return }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="flex h-10 max-w-full shrink-0 items-center justify-between gap-4 rounded-[var(--kol-radius-4)] bg-oq-06 pr-1 pl-3 max-md:h-13 max-md:w-full">
      <code className="min-w-0 overflow-x-auto font-mono text-[13px] leading-[18px] whitespace-nowrap max-[360px]:text-[11px]">{command}</code>
      <Button size="md" onClick={copy} className="shrink-0 px-3">{copied ? 'copied' : 'copy'}</Button>
    </div>
  )
}

const setIn = (title) => [].concat(title).map((part, i, all) => {
  if (typeof part === 'string') return typeof (all[i + 1] ?? '') === 'string' ? part : part.trimEnd().slice(0, part.trimEnd().lastIndexOf(' ') + 1)
  const before = typeof all[i - 1] === 'string' ? all[i - 1].trimEnd() : ''
  return (
    <span key={i} className="whitespace-nowrap">
      {before.slice(before.lastIndexOf(' ') + 1)}{' '}
      <span aria-hidden className="mx-[0.06em] inline-block h-[0.74em] overflow-hidden rounded-[var(--kol-radius-4)] align-baseline" style={{ width: part.width ?? '0.74em' }}>{part.piece}</span>
    </span>
  )
})

function Screen({ variant, mark, name, headerAction, title, stage, lede, command, actions = [], note, footer, children }) {
  const mobile = useMobile()
  const [page, heading] = useFit(variant)
  const { label, primary: _primary, ...lead } = leadOf(actions, headerAction) ?? {}
  const x = mobile ? 'px-4' : 'px-6'
  const logo = <span role="img" aria-label={name} className="flex shrink-0">{mark}</span>
  const enter = headerAction && <Button size="lg" onClick={headerAction.onClick} className="shrink-0 px-4">{headerAction.label}</Button>
  const act = command ? <Command command={command} /> : label && <Button size="lg" variant="accent" {...lead} className="shrink-0 px-5 max-md:w-full max-md:justify-center">{label}</Button>
  const quiet = note && <p className="text-[12px] leading-[18px] text-balance text-oq-64">{note}</p>
  const text = 'text-[14px] leading-[20px] text-oq-64'
  const piece = <div className="min-h-[34%] shrink-0 grow basis-0 overflow-hidden">{stage}</div>
  const foot = footer && <footer className={`flex shrink-0 items-start justify-between gap-6 py-3 text-[12px] leading-[18px] text-oq-64 ${x}`}>{footer}</footer>
  const top = <header className={`flex h-16 shrink-0 items-center justify-between ${x}`}>{logo}{enter}</header>
  const h1 = (className) => <h1 ref={heading} className={`font-medium ${className}`}>{variant === 'sentence' ? setIn(title) : wordsOf(title)}</h1>
  return (
    <div ref={page} className="flex h-(--kol-landing-h,100dvh) flex-col overflow-x-hidden overflow-y-auto bg-surface-primary font-sans text-surface-on-primary antialiased" data-screen="landing-signed-out" data-variant={variant}>
      {variant === 'window' && (
        <>
          <main className="contents">{piece}</main>
          <div className="shrink-0 border-t border-oq-12 bg-surface-secondary">
            {mobile ? (
              <div className="flex flex-col gap-3 px-4 pt-4 pb-4">
                <div className="flex items-center justify-between">{logo}{enter}</div>
                {h1('tracking-[-0.02em] text-balance')}
                <p className={`text-pretty ${text}`}>{lede}</p>
                <div className="flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-4">{act}{quiet}</div>
              </div>
            ) : (
              <div className="grid grid-cols-12 gap-x-6 px-6 pt-6 pb-6">
                <div className="col-span-1">{logo}</div>
                {h1('col-span-5 tracking-[-0.02em] text-balance')}
                <p className={`col-span-3 text-pretty ${text}`}>{lede}</p>
                <div className="col-span-3 flex flex-col items-end gap-3 text-right"><div className="flex max-w-full flex-wrap justify-end gap-2">{act}{enter}</div>{quiet}</div>
              </div>
            )}
            {foot}
          </div>
        </>
      )}
      {variant === 'stage' && (
        <>
          {top}
          <main className="contents">
            <div className={`shrink-0 pt-6 pb-10 max-md:pt-3 max-md:pb-6 md:grid md:grid-cols-12 md:items-end md:gap-x-6 ${x}`}>
              {h1('tracking-[-0.03em] text-balance md:col-span-7')}
              <div className="flex flex-col items-start gap-4 max-md:mt-3 md:col-span-5">
                <p className={`text-balance ${text}`}>{lede}</p>
                <div className="flex w-full flex-col items-start gap-3 lg:flex-row lg:items-center lg:gap-4">{act}{quiet}</div>
              </div>
            </div>
            <div className="flex min-h-[34%] shrink-0 grow basis-0 flex-col border-y border-oq-12">{stage}</div>
          </main>
          {foot}
        </>
      )}
      {variant === 'sentence' && (
        <>
          {top}
          <main className="contents">
            <div className={`flex shrink-0 grow flex-col justify-center py-6 ${x}`}>{h1('tracking-[-0.045em]')}</div>
            <div className={`shrink-0 pb-6 max-md:pb-4 md:grid md:grid-cols-12 md:items-end md:gap-x-6 ${x}`}>
              <p className="text-[16px] leading-[24px] text-balance max-md:text-[14px] max-md:leading-[20px] md:col-span-5">{lede}</p>
              <div className="flex items-center gap-4 max-md:mt-5 max-md:flex-col max-md:items-start max-md:gap-3 md:col-span-6 md:col-start-7 md:justify-end"><div className="max-md:order-2">{quiet}</div>{act}</div>
            </div>
          </main>
          {foot}
        </>
      )}
      {children}
    </div>
  )
}

const Act = ({ phone, primary, ...p }) => (phone
  ? <Button size="md" {...(primary ? { variant: 'accent' } : { variant: 'primary' })} className="px-5" {...p} />
  : <Button {...(primary ? { variant: 'accent' } : {})} {...p} />)

function Split({ mark, name, headerAction, title, lede, actions = [], note, picture, pictureAlt, stills = [], footer, children }) {
  const phone = useMediaQuery('(max-width: 767px)')
  const { label: leadLabel, primary: _primary, ...lead } = leadOf(actions, headerAction) ?? {}
  const hero = (leadLabel || note) && (
    <>
      {leadLabel && <Act phone={phone} primary {...lead}>{leadLabel}</Act>}
      {note && <p className="basis-full text-[11px] leading-[15px] text-oq-64">{note}</p>}
    </>
  )
  return (
    <div className="flex min-h-(--kol-landing-h,100dvh) flex-col bg-surface-primary font-sans text-surface-on-primary antialiased" data-screen="landing-signed-out">
      <header className="mx-auto flex h-16 w-full max-w-[1200px] shrink-0 items-center gap-3 px-5">
        {mark}
        <span className="flex-1 text-[16px] leading-[22px] font-[var(--kol-kolbox-title-weight,500)]">{name}</span>
        {headerAction && <Act phone={phone} onClick={headerAction.onClick}>{headerAction.label}</Act>}
      </header>
      <main className="flex-1">
        <div className="flex min-h-[calc(var(--kol-landing-h,100dvh)-4rem)] flex-col justify-center">
          <SectionSplit headline={wordsOf(title)} body={lede} actions={hero} ratio="auto" className="[--kol-container-max:1200px] [--kol-pad-section-x:20px]"
            media={picture && <img src={picture} alt={pictureAlt ?? name} className="mx-auto block h-auto max-h-[calc(var(--kol-landing-h,100dvh)-4rem-2*var(--kol-section-py))] w-auto max-w-full object-contain max-md:max-h-[calc(var(--kol-landing-h,100dvh)*0.32)]" />} />
        </div>
        {stills.length > 0 && (
          <section className="mx-auto w-full max-w-[1200px] px-5 pb-16" aria-label="What is in it">
            <Carousel className="is-slides max-md:[&_.kol-embla-slide]:w-full" options={{ align: 'start', loop: false, containScroll: 'trimSnaps' }}>
              {stills.map((s) => (
                <figure key={s.label} className="flex flex-col gap-3">
                  <img src={s.still} alt={`${s.label} in ${name}`} loading="lazy" draggable={false} className="aspect-[16/10] w-full rounded-[var(--kol-radius-12)] bg-surface-secondary object-cover" />
                  <figcaption className="flex flex-col gap-1">
                    <span className="font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[11px] leading-4 text-surface-on-primary uppercase">{s.label}</span>
                    {s.text && <span className="text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)] text-oq-64 max-md:hidden">{s.text}</span>}
                  </figcaption>
                </figure>
              ))}
            </Carousel>
          </section>
        )}
      </main>
      {footer && <footer className="text-[11px] leading-[15px] mx-auto w-full max-w-[1200px] shrink-0 px-5 pb-6 text-oq-64">{footer}</footer>}
      {children}
    </div>
  )
}

/* taxonomy-ok: organism, a whole signed-out page in four variants: the mark, the message, its action, the piece and a footer */
/**
 * AppLanding: An app's signed-out page, in four variants. `window` (A): the piece fills the screen, the words are one strip along
 * the foot with a line on top. `stage` (B): the mark and the header's action, the message and its text, the piece the full width
 * in the middle, a footer. `sentence` (C): the title is the page, with pieces set in it. `split` (D): the words beside a picture,
 * the app's screens in a Carousel under them; it scrolls. The first three are exactly one screen: the title takes the largest step
 * of the type ramp that leaves everything in it, and the piece keeps a third of the height or more. In those three the mark stands
 * alone, with `name` as what a screen reader says. Every word, picture and piece is the host's. One action is drawn: `command`,
 * else the entry of `actions` marked `primary`, else the first that does not repeat the header's. `children` draw over the page
 * (a sign-in window). `--kol-landing-h` on a box round it is its height there, in place of the screen's.
 *
 * @param {'window'|'stage'|'sentence'|'split'} [variant='split']
 * @param {ReactNode} [mark]   the app's mark, 32 across
 * @param {string}   name      the app's name; `split` writes it beside the mark
 * @param {Object}   [headerAction]  { label, onClick } at the top right; in `window` on a desk beside the action
 * @param {string|Array} title  the message; for `sentence` a list of text and pieces, `['Images, ', { piece, width: '1.9em' }, ' and type']`, a piece staying on the line of the word before it. The other variants draw the text of a list
 * @param {ReactNode} [stage]   the piece, for `window` and `stage`: one node that fills its box (`h-full w-full`) and answers the mouse, a finger and the keys itself
 * @param {ReactNode} [lede]
 * @param {string}   [command]  a command to copy, in place of the action; not in `split`
 * @param {Array}    [actions]  [{ label, onClick, primary, ...data attributes }]; the page draws one
 * @param {ReactNode} [note]    the quiet line by the action
 * @param {ReactNode} [footer]  one line at the foot; two nodes stand at its two ends
 * @param {string}   [picture]  `split`: the hero's picture, an address, beside the words
 * @param {string}   [pictureAlt]  `split`: the words that stand for the picture; the app's name without them
 * @param {Array}    [stills]   `split`: [{ label, still (a picture's address), text }]
 */
export default function AppLanding({ variant = 'split', ...props }) {
  return variant === 'split' ? <Split {...props} /> : <Screen variant={variant} {...props} />
}

export function DemoBar({ phone, text, phoneText = text, action, onAction }) {
  if (phone) return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-[47px] items-center justify-between gap-3 bg-accent-tint px-4 font-sans text-[15px] leading-5 text-surface-on-primary" data-demo-bar>
      <span>{phoneText}</span>
      <ButtonBase hover={false} onClick={onAction}>{action}</ButtonBase>
    </div>
  )
  return (
    <div className="text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)] relative z-[60] flex h-8 shrink-0 items-center gap-3 bg-accent-tint px-3 font-sans text-surface-on-primary" data-demo-bar>
      <span className="min-w-0 flex-1 truncate">{text}</span>
      <Button variant="accent" onClick={onAction}>{action}</Button>
    </div>
  )
}
