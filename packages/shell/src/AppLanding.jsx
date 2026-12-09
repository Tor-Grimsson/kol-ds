import { Button, useMediaQuery } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism — a whole signed-out page: a header, the hero with its actions, a figure grid and a footer */
/**
 * AppLanding — an app's signed-out page on a desk and a phone, from kol-fxr's `landing/Landing.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.5): the header (the `mark`, the `name`, the header's action), the hero (`title`,
 * `lede`, the `actions`, the `note`), the `stills` as a grid (three across and two down, six across from 1024; a phone
 * keeps the labels only), the `footer`. Every word and picture is the host's. A button takes the place's size: the desk's
 * kolbox Button, the phone's 44. `children` draw over it (a sign-in window).
 *
 * @param {ReactNode} [mark]   the app's mark, 32 across
 * @param {string}   name      the app's name in the header
 * @param {Object}   [headerAction]  { label, onClick } at the header's right
 * @param {ReactNode} title     the hero's line
 * @param {ReactNode} [lede]
 * @param {Array}    [actions]  [{ label, onClick, primary, ...data attributes }]
 * @param {ReactNode} [note]    the quiet line under the actions
 * @param {Array}    [stills]   [{ label, still (a picture's address), text }]
 * @param {ReactNode} [footer]
 */
const Act = ({ phone, primary, ...p }) => (phone
  ? <Button size="lg" {...(primary ? { variant: 'accent' } : { tone: 'grey' })} className="px-5" {...p} />
  : <Button variant="kolbox" tone={primary ? 'primary' : undefined} {...p} />)

export default function AppLanding({ mark, name, headerAction, title, lede, actions = [], note, stills = [], footer, children }) {
  const phone = useMediaQuery('(max-width: 767px)')
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-surface-primary font-sans text-surface-on-primary antialiased" data-screen="landing-signed-out">
      <header className="mx-auto flex h-16 w-full max-w-[1200px] shrink-0 items-center gap-3 px-5">
        {mark}
        <span className="flex-1 text-[16px] leading-[22px] font-[var(--kol-kolbox-title-weight,500)]">{name}</span>
        {headerAction && <Act phone={phone} onClick={headerAction.onClick}>{headerAction.label}</Act>}
      </header>
      <main className="mx-auto flex min-h-0 w-full max-w-[1200px] flex-1 flex-col px-5">
        <section className="flex shrink-0 flex-col items-start gap-5 pt-4 pb-6 md:pt-10 md:pb-10">
          <h1 className="max-w-[16ch] text-[36px] leading-[40px] font-medium tracking-[-0.02em] md:text-[56px] md:leading-[60px]">{title}</h1>
          {lede && <p className="max-w-[56ch] text-[16px] leading-6 text-oq-64">{lede}</p>}
          {actions.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {actions.map(({ label, ...a }) => <Act key={label} phone={phone} {...a}>{label}</Act>)}
            </div>
          )}
          {note && <p className="text-[11px] leading-[15px] text-oq-64">{note}</p>}
        </section>
        {stills.length > 0 && (
          <section className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-x-4 gap-y-4 pb-6 lg:grid-cols-6 lg:grid-rows-1" aria-label="What is in it">
            {stills.map((s) => (
              <figure key={s.label} className="flex min-h-0 flex-col gap-3">
                <img src={s.still} alt={`${s.label} in ${name}`} loading="lazy" className="min-h-0 w-full flex-1 rounded-[var(--kol-radius-12)] bg-surface-secondary object-cover" />
                <figcaption className="flex shrink-0 flex-col gap-1">
                  <span className="font-mono text-[11px] leading-4 text-surface-on-primary uppercase">{s.label}</span>
                  {s.text && <span className="text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)] text-oq-64 max-md:hidden">{s.text}</span>}
                </figcaption>
              </figure>
            ))}
          </section>
        )}
      </main>
      {footer && <footer className="text-[11px] leading-[15px] mx-auto w-full max-w-[1200px] shrink-0 px-5 pb-6 text-oq-64">{footer}</footer>}
      {children}
    </div>
  )
}

/* DemoBar — over every screen of a demo, saying so with its one action (Sign in). On a desk it stands above the frame,
   32 high; on a phone in the top 47 the phone's screens leave empty (MobileScreen). `text` and `phoneText` the words */
export function DemoBar({ phone, text, phoneText = text, action, onAction }) {
  if (phone) return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-[47px] items-center justify-between gap-3 bg-accent-tint px-4 font-sans text-[15px] leading-5 text-surface-on-primary" data-demo-bar>
      <span>{phoneText}</span>
      <Button size="lg" variant="bare" onClick={onAction}>{action}</Button>
    </div>
  )
  return (
    <div className="text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)] relative z-[60] flex h-8 shrink-0 items-center gap-3 bg-accent-tint px-3 font-sans text-surface-on-primary" data-demo-bar>
      <span className="min-w-0 flex-1 truncate">{text}</span>
      <Button variant="kolbox" tone="primary" onClick={onAction}>{action}</Button>
    </div>
  )
}
