import { Button, ButtonBase, Carousel, SectionSplit, useMediaQuery } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism — a whole signed-out page: a header, the hero with its picture and action, the screens and a footer */
/**
 * AppLanding — An app's signed-out page. an app's signed-out page on a desk and a phone, from kol-fxr's `landing/Landing.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.5; grown into the landing by plan-2026-12-15-browse-alignment W5, ticket SignedOutLanding):
 * the header (the `mark`, the `name`, the header's action), the hero as a `SectionSplit` (`title`, `lede`, one action, the
 * `note`, the `picture` beside the words, under them on a phone), the `stills` in a `Carousel` (one screen large with the
 * next one showing, arrows and drag; a phone shows one screen full width and keeps the labels only), the `footer`. The header
 * and the hero fill the first screen, the hero centred under the header; the screens and the footer follow below. The page
 * scrolls. Every word and picture is the host's. The hero draws one action: the one marked `primary`, else the first that
 * does not repeat the header's, as the accent Button. A button takes the place's size: the desk's kolbox Button, the
 * phone's 44. `children` draw over it (a sign-in window).
 *
 * @param {ReactNode} [mark]   the app's mark, 32 across
 * @param {string}   name      the app's name in the header
 * @param {Object}   [headerAction]  { label, onClick } at the header's right
 * @param {ReactNode} title     the hero's line
 * @param {ReactNode} [lede]
 * @param {Array}    [actions]  [{ label, onClick, primary, ...data attributes }]; the hero draws one
 * @param {ReactNode} [note]    the quiet line under the action
 * @param {string}   [picture]  the hero's picture, an address, beside the words
 * @param {Array}    [stills]   [{ label, still (a picture's address), text }]
 * @param {ReactNode} [footer]
 */
const Act = ({ phone, primary, ...p }) => (phone
  ? <Button size="md" {...(primary ? { variant: 'accent' } : { variant: 'primary' })} className="px-5" {...p} />
  : <Button {...(primary ? { variant: 'accent' } : {})} {...p} />)

export default function AppLanding({ mark, name, headerAction, title, lede, actions = [], note, picture, stills = [], footer, children }) {
  const phone = useMediaQuery('(max-width: 767px)')
  const { label: leadLabel, primary: _primary, ...lead } = actions.find((a) => a.primary) ?? actions.find((a) => a.label !== headerAction?.label) ?? {}
  const hero = (leadLabel || note) && (
    <>
      {leadLabel && <Act phone={phone} primary {...lead}>{leadLabel}</Act>}
      {note && <p className="basis-full text-[11px] leading-[15px] text-oq-64">{note}</p>}
    </>
  )
  return (
    <div className="flex min-h-dvh flex-col bg-surface-primary font-sans text-surface-on-primary antialiased" data-screen="landing-signed-out">
      <header className="mx-auto flex h-16 w-full max-w-[1200px] shrink-0 items-center gap-3 px-5">
        {mark}
        <span className="flex-1 text-[16px] leading-[22px] font-[var(--kol-kolbox-title-weight,500)]">{name}</span>
        {headerAction && <Act phone={phone} onClick={headerAction.onClick}>{headerAction.label}</Act>}
      </header>
      <main className="flex-1">
        <div className="flex min-h-[calc(100dvh-4rem)] flex-col justify-center">
          <SectionSplit headline={title} body={lede} actions={hero} ratio="auto" className="[--kol-container-max:1200px] [--kol-pad-section-x:20px]"
            media={picture && <img src={picture} alt={name} className="mx-auto block h-auto max-h-[calc(100dvh-4rem-2*var(--kol-section-py))] w-auto max-w-full object-contain max-md:max-h-[32dvh]" />} />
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
