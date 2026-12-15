import { Divider, SectionText } from '@kolkrabbi/kol-component'

export default function PageSection({ id, label, title, body, children, className = '', fullbleed = false, divider = false, level = 'section' }) {
  const hasHead = label || title || body
  const cls = [
    'kol-page',
    'kol-page-section',
    fullbleed && 'kol-page--fullbleed',
    className,
  ].filter(Boolean).join(' ')
  return (
    <section id={id} className={cls}>
      {divider && <Divider className="kol-page-section-divider" />}
      {hasHead && (
        <header className={fullbleed ? 'max-w-[var(--kol-content-panel)]' : 'max-w-[var(--kol-content-column)]'}>
          <SectionText
            eyebrow={label}
            eyebrowClass="kol-prose-label"
            headline={title}
            headlineAs={level === 'page' ? 'h1' : 'h2'}
            headlineClass="kol-prose-title"
            body={body}
            bodyClass="kol-prose-lede"
            gap="gap-0"
          />
        </header>
      )}
      {children}
    </section>
  )
}
