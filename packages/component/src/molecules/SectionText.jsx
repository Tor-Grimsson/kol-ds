import IconGlyph from '../utilities/IconGlyph.jsx'
/**
 * SectionText — The label, headline and body block. the ruled text block of the SECTION family (SectionSet,
 * kol-website 2026-08-26): label · headline · body · actions, every slot
 * opt-in — an omitted slot renders nothing. The section-tier twin of
 * ContentText: the card family solved "every organism types its own kicker /
 * heading / body by hand" on 2026-08-15, and the sections had the same
 * disease — zero shared text primitive across hero, split, cards band, CTA.
 *
 * Type by ROLE, never a threaded class (DS ruling 2026-08-15): `headlineSize`
 * picks one type class for the headline. `pull` is the split's display pull
 * (`.kol-section-text-pull`, the old `.kol-feature-split-pull`).
 *
 * Every default class is a SEAM (the ContentText pattern): pass `labelClass`
 * / `bodyClass` / `actionsClass` to replace the string whole — that is how
 * SectionHero's eyebrow and SectionCta's rows wear their own voices on the
 * same anatomy. THE LABEL IS UPPERCASE BY ROLE (user ruling 2026-08-26):
 * an eyebrow is caps by design language, so the span carries
 * `.kol-section-text-eyebrow`; headline, body and actions render as authored.
 *
 * @param {ReactNode} eyebrow      the eyebrow — THE EYEBROW HAS ONE NAME (2026-08-27); `label` is its alias
 * @param {ReactNode} headline     the heading
 * @param {'pull'|'display-01'|'display-02'|'display-03'|'display-04'|'heading-01'|'heading-02'|'heading-03'|'heading-04'|'heading-05'} [headlineSize='heading-02']
 * @param {string}    [headlineAs='h2']  element for the headline
 * @param {'auto'|'upper'} [headlineCase='auto']  `upper` = the caps role (`.kol-section-text-caps`) —
 *                    a title card; the split hero sets it (SectionHeroNoOverrides, 2026-08-26:
 *                    a ROLE on the molecule, never a hero-side class)
 * @param {ReactNode} body         lede / paragraph(s)
 * @param {ReactNode} actions      row of Buttons / links / Tags
 * @param {'inline'|'below'|'head'} actionsPlacement  where the cluster sits — a level's default; `head` puts it on the headline's row whatever the body
 * @param {'start'|'center'} [align='start']  text-align + item alignment
 * @param {string}    [gap='gap-4']  inner rhythm (a Tailwind gap step)
 * @param {ReactNode} children     extra slots rendered between body and actions
 *                                 (the split's stats strip)
 * @param {string}    eyebrowClass (alias labelClass) · bodyClass · actionsClass  full class overrides (eyebrow default: the hero's `kol-helper-12 text-meta`)
 * @param {object}    slotClass    extra classes per slot — `{ eyebrow, headline, body, actions }` (`label` still read)
 *                                 (SectionRevealSeams, 2026-08-26: a consumer's reveal system
 *                                 stamps `reveal` on each part; nothing animates in the DS)
 * @param {object}    slotStyle    inline style per slot — `{ headline: { '--reveal-delay': '0.1s' } }`
 * @param {string}    className    extra classes on the block
 * @param {'page'|'app'|'section'|'content'|'document'} [variant]  THE HEADER VARIANTS (was `level` until 2026-10-31 — user: `variant`
 *                    is the only word for a variant; `level` stays a deprecated alias on the retirement ledger) (2026-10-22, user: *"rename PageHeader to
 *                    something that describes section text elements"* — PageHeader is now an alias of this). A
 *                    level fills the role defaults; any explicit prop still wins. page = h1 display-01 over
 *                    `.kol-header-lede` — the hero; app = h1 display-01 at 46/60 over `.kol-header-lede-app`;
 *                    section = h2 display-03 over `.kol-header-lede-section`; content = h3 heading-04 under a
 *                    `kol-eyebrow`, over body-01 fg-64 at 64ch — a section of a page's CONTENT (a dev tab's
 *                    sections, DevSectionHeader, kol-fxr); document = h1 36/1.2 bold display face over a 15/1.6 body-face lede
 *                    to 724px — a document's own page (DocumentIndex). A level sets actions inline, and the bottom rhythm
 *                    to `--kol-page-header-mb` (40px; content 16px). Unset = the section family as before.
 * @param {ReactNode} media        a mark above the eyebrow (a logo, an SVG) — with a `level` only
 * @param {ReactNode} meta         a fact at the far end of the HEADLINE's row (float-everything W9 row 140, 2026-11-04 —
 *                    `Website traffic · kolkrabbi.io · Umami`): the source or scope, in mono on fg-64 (`kol-mono-12 text-meta`), baseline-aligned with the title. Unset, nothing
 * @param {string}    [metaClass]  the meta's class, replacing `kol-mono-12 text-meta` whole (plan-2026-12-06-folio-home W1.1)
 * @param {boolean}   [inline=false]  the numbered section head (apps/folio's, plan-2026-12-06-folio-home W1.1): the eyebrow,
 *                    the headline and the meta on one baseline row, `gap` apart and in that order, the meta right after the
 *                    headline; body and actions are not drawn
 */
export const HEADLINE_ROLE = {
  pull: 'kol-section-text-pull',
  'display-01': 'kol-sans-display-01',
  'display-02': 'kol-sans-display-02',
  'display-03': 'kol-sans-display-03',
  'display-04': 'kol-sans-display-04',
  'heading-01': 'kol-sans-heading-01',
  'heading-02': 'kol-sans-heading-02',
  'heading-03': 'kol-sans-heading-03',
  'heading-04': 'kol-sans-heading-04',
  'heading-05': 'kol-sans-heading-05',
}

export const SECTION_TEXT_LEVELS = {
  page: { title: 'kol-sans-display-01', lede: 'kol-header-lede' },
  app: { title: 'kol-sans-display-01 text-[46px] md:text-[60px]', lede: 'kol-header-lede-app' },
  section: { title: 'kol-sans-display-03', lede: 'kol-header-lede-section', as: 'h2' },
  content: { title: 'kol-sans-heading-04', lede: 'kol-sans-body-01 text-body', eyebrow: 'kol-eyebrow text-meta', as: 'h3', gap: 'gap-2', mb: '16px', measure: '64ch' },
  document: { title: 'font-[family-name:var(--kol-font-family-sans)] text-[36px] font-bold leading-[1.2] tracking-[-0.005em]', lede: 'm-0 font-[family-name:var(--kol-font-family-sans-neutral)] text-[15px] leading-[1.6] text-scream', measure: '724px' },
}

function SectionTextDefault({
  eyebrow,
  label,
  headline,
  headlineSize = 'heading-02',
  headlineAs,
  headlineCase = 'auto',
  headlineClass,
  body,
  actions,
  align = 'start',
  gap,
  children,
  eyebrowClass,
  labelClass,
  bodyClass,
  actionsClass,
  actionsPlacement,
  slotClass = {},
  slotStyle = {},
  className = '',
  style,
  variant: variantProp,
  level,
  media,
  meta,
  metaClass = 'kol-mono-12 text-meta',
  inline = false,
}) {
  const variant = variantProp ?? level
  const L = variant ? SECTION_TEXT_LEVELS[variant] ?? SECTION_TEXT_LEVELS.page : null
  const Headline = headlineAs ?? L?.as ?? (L ? 'h1' : 'h2')
  if (L) {
    headlineClass = `text-scream ${headlineClass ?? L.title}`
    bodyClass ??= `${L.lede} min-w-0`
    actionsClass ??= 'flex items-center gap-4'
    actionsPlacement ??= 'inline'
    slotStyle = L.measure && !slotStyle.body?.maxWidth ? { ...slotStyle, body: { ...slotStyle.body, maxWidth: L.measure } } : slotStyle
    if (!media) style = { marginBottom: `var(--kol-page-header-mb, ${L.mb ?? '40px'})`, ...style }
  }
  gap ??= L?.gap ?? (L ? 'gap-3' : 'gap-4')
  bodyClass ??= 'kol-section-text-body'
  actionsClass ??= 'flex flex-wrap gap-4'
  actionsPlacement ??= 'below'
  const eb = eyebrow ?? label
  const ebClass = eyebrowClass ?? labelClass ?? (L ? L.eyebrow ?? 'kol-helper-12 text-oq-64' : 'kol-helper-12 text-meta')
  const cls = (base, slot) => `${base} ${slotClass[slot] ?? (slot === 'eyebrow' ? slotClass.label : undefined) ?? ''}`.trim()
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  const inlineActions = actionsPlacement === 'inline' && !!actions && !!body
  const headRow = actionsPlacement === 'head' && !!actions && !!headline
  const inlineHead = (actionsPlacement === 'inline' && !!actions && !body && !!headline) || headRow
  if (inline) {
    const H = headlineAs ?? 'h2'
    return (
      <div className={`kol-section-text flex items-baseline whitespace-nowrap ${gap ?? 'gap-4'} ${className}`.trim()} style={style}>
        {eb != null && <span className={cls(`kol-section-text-eyebrow ${eyebrowClass ?? labelClass ?? 'kol-helper-12 text-meta'}`, 'eyebrow')}>{eb}</span>}
        <H className={cls(`kol-section-text-headline ${headlineClass ?? (HEADLINE_ROLE[headlineSize] ?? HEADLINE_ROLE['heading-02'])}`, 'headline')}>{headline}</H>
        {meta != null && <span className={metaClass}>{meta}</span>}
      </div>
    )
  }
  const titleNode = headline && <Headline className={cls(`kol-section-text-headline ${headlineClass ?? (HEADLINE_ROLE[headlineSize] ?? HEADLINE_ROLE['heading-02'])}${headlineCase === 'upper' ? ' kol-section-text-caps' : ''}`, 'headline')} style={slotStyle.headline}>{headline}</Headline>
  const headlineNode = titleNode && meta
    ? <div className="flex self-stretch items-baseline justify-between gap-6">{titleNode}<span className={`${metaClass} shrink-0`}>{meta}</span></div>
    : titleNode
  const bodyNode = body && (typeof body === 'string'
    ? <p className={cls(bodyClass, 'body')} style={slotStyle.body}>{body}</p>
    : <div className={cls(bodyClass, 'body')} style={slotStyle.body}>{body}</div>)
  const cluster = actions && (
    <div className={cls(`${actionsClass} shrink-0 md:h-0 md:self-center`, 'actions')} style={slotStyle.actions}>{actions}</div>
  )
  const block = (
    <div className={`kol-section-text flex flex-col ${gap} ${alignCls} ${className}`.replace(/\s+/g, ' ').trim()} style={style}>
      {eb && <span className={cls(`kol-section-text-eyebrow ${ebClass}`, 'eyebrow')} style={slotStyle.eyebrow ?? slotStyle.label}>{eb}</span>}
      {headlineNode && (inlineHead
        ? (
          <div className={`flex flex-wrap self-stretch ${headRow ? 'items-center' : 'items-baseline'} justify-between gap-x-6 gap-y-3`}>
            {headlineNode}
            <div className={cls(`${actionsClass} shrink-0`, 'actions')} style={slotStyle.actions}>{actions}</div>
          </div>
        )
        : headlineNode)}
      {bodyNode && (inlineActions
        ? (
          <div className="flex flex-col md:flex-row self-stretch md:items-baseline md:justify-between gap-3 md:gap-6">
            {bodyNode}
            {cluster}
          </div>
        )
        : bodyNode)}
      {children}
      {actions && !inlineActions && !inlineHead && <div className={cls(actionsClass, 'actions')} style={slotStyle.actions}>{actions}</div>}
    </div>
  )
  if (!(L && media)) return block
  return (
    <div className="flex flex-col gap-4" style={{ marginBottom: `var(--kol-page-header-mb, ${L.mb ?? '40px'})` }}>
      <span className="inline-flex text-emphasis">{media}</span>
      {block}
    </div>
  )
}

function SectionTextPageHeader({ headline, menu, actions, glyph, className = '' }) {
  return (
    <div className={`kol-section-text--page-header mt-3 flex h-16 shrink-0 items-center gap-4 px-8 max-md:h-auto max-md:flex-wrap max-md:gap-y-2 max-md:px-4 ${className}`.trim()} data-browser-title-row>
      {glyph ?? <IconGlyph name="folder" size={40} className="kol-section-text-glyph" />}
      <div className="flex min-w-0 flex-1 items-center gap-1 max-md:flex-wrap">
        <h1 className="kol-section-text-title truncate">{headline}</h1>
        {menu}
      </div>
      <div className="flex shrink-0 items-center gap-2 max-md:w-full max-md:flex-wrap">{actions}</div>
    </div>
  )
}

export default function SectionText({ pageHeader = false, ...props }) {
  if (pageHeader) return <SectionTextPageHeader {...props} />
  return <SectionTextDefault {...props} />
}
