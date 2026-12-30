import { useEffect, useState } from 'react'
import { CodeBlock, Kbd } from '@kolkrabbi/kol-component'
import mark from '../../../public/vcap/favicon.svg'

const DIM = 'text-oq-64'
const LINE = 'border-(--kol-ui-line)'
const DOT = 'size-2 shrink-0 animate-[vcap-pulse_2.4s_ease-in-out_infinite] rounded-full bg-(--vcap-rec)'

/** Frame: vcap's page. A rail of the sections at the left, the page beside it, the studio at the foot.
 * @param {string} version  @param {Array} groups [{ label, items: [{ label, id } | { label, href }] }]  @param {ReactNode} children */
export function Frame({ version, groups, children }) {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')]
    let edge = null
    const edges = () => {
      const top = window.scrollY < 100
      const foot = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80
      edge = top ? 'top' : foot ? 'foot' : null
      if (top) setOpen(sections[0]?.id)
      else if (foot) setOpen(sections.at(-1)?.id)
    }
    const watch = new IntersectionObserver((entries) => {
      if (edge) return
      const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (seen[0]) setOpen(seen[0].target.id)
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 })
    sections.forEach((s) => watch.observe(s))
    window.addEventListener('scroll', edges, { passive: true })
    edges()
    return () => { watch.disconnect(); window.removeEventListener('scroll', edges) }
  }, [])
  const top = (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); history.replaceState(null, '', location.pathname) }
  return (
    <div className="mx-auto grid min-h-dvh max-w-[1080px] grid-cols-[200px_1fr] bg-surface-primary font-[family-name:var(--kol-font-family-mono)] text-[13px] leading-[1.6] text-surface-on-primary antialiased max-md:grid-cols-1">
      <nav aria-label="Sections" className={`sticky top-0 h-dvh self-start overflow-y-auto border-r ${LINE} py-8 pr-4 pl-6 max-md:hidden`}>
        <a href="#" onClick={top} aria-label="scroll to top" className="mb-8 flex items-center gap-2 text-surface-on-primary no-underline">
          <span className={DOT} />
          <span className="font-bold tracking-[0.04em]">vcap</span>
          {version && <span className={`ml-auto text-[11px] ${DIM}`}>v{version}</span>}
        </a>
        {groups.map((g, i) => (
          <div key={g.label}>
            {i > 0 && <div className="my-4 h-px bg-(--kol-ui-line)" />}
            <div className="mb-1.5 text-[10px] font-medium tracking-[0.08em] text-oq-32 uppercase">{g.label}</div>
            <ul className="m-0 list-none p-0">
              {g.items.map((it) => {
                const lit = it.id && it.id === open
                return (
                  <li key={it.label}>
                    <a href={it.href ?? `#${it.id}`} {...(it.href?.startsWith('http') && !it.self && { target: '_blank', rel: 'noopener' })} aria-current={lit ? 'location' : undefined}
                      className={`block py-1 pl-3 text-[12px] tracking-[0.02em] no-underline hover:text-surface-on-primary ${lit ? 'text-surface-on-primary' : DIM}`}>
                      {lit && <span aria-hidden="true" className="-ml-3 text-(--vcap-accent)">▸ </span>}{it.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
      <main className="w-full max-w-[760px] min-w-0 px-12 py-8 max-md:px-4 max-md:py-6">
        {children}
        <footer className={`mt-[120px] flex flex-col items-center gap-3 border-t ${LINE} pt-12 pb-16 text-center`}>
          <a href="https://kolkrabbi.io" target="_blank" rel="noopener" aria-label="Kolkrabbi Vinnustofa" className="inline-flex opacity-70 transition-opacity hover:opacity-100"><img src={mark} alt="" width="40" height="40" /></a>
          <p className={`m-0 text-[11px] tracking-[0.02em] ${DIM}`}><a href="https://kolkrabbi.io" target="_blank" rel="noopener" className="vcap-link text-surface-on-primary">Kolkrabbi Vinnustofa</a> 2027</p>
        </footer>
      </main>
    </div>
  )
}

/** Title: the page's name and its line, a rule under them. */
export const Title = ({ children, line }) => (
  <section className={`mb-14 border-b ${LINE} pb-6`}>
    <h1 className="m-0 mb-1.5 text-[40px] leading-[1.6] font-bold tracking-[-0.02em]">{children}</h1>
    <p className={`m-0 ${DIM}`}>{line}</p>
  </section>
)

/** Section: a part of the page, a red dot and its name over it. `mark` goes in front of the name. */
export const Section = ({ id, title, mark = '', children }) => (
  <section id={id} className="mb-14 scroll-mt-8">
    <h2 className="m-0 mb-4 flex items-center gap-2.5 text-[14px] font-medium tracking-[0.02em] text-(--vcap-accent)"><span className={DOT} />{mark}{title ?? id}</h2>
    {children}
  </section>
)

/** Steps: numbered steps, 01 and on in red, a rule between. */
export const Steps = ({ children }) => <ol className="vcap-steps m-0 list-none p-0">{children}</ol>

/** Code: a block of code, as KOL draws it. */
export const Code = ({ children, language = 'js' }) => <div className="vcap-code my-2.5"><CodeBlock code={children} language={language} filename={language === 'bash' ? 'terminal' : 'console'} numbers /></div>

/** C: code in a line. */
export const C = ({ children }) => <code className="rounded-[2px] bg-(--kol-ui-field) px-[5px] py-px text-[0.95em] text-surface-on-primary">{children}</code>

/** K: a key. */
export const K = ({ children }) => <Kbd size="sm" className="mx-0.5 align-baseline">{children}</Kbd>

/** Rule: the line between two groups of sections. */
export const Rule = () => <hr className="my-[72px] h-px border-0 bg-(--kol-ui-line)" />

/** Muted: a quiet paragraph. */
export const Muted = ({ children }) => <p className={`my-2 mb-3 ${DIM}`}>{children}</p>

/** A: a link in the text. */
export const A = ({ href, children }) => <a href={href} target="_blank" rel="noopener" className="vcap-link text-(--kol-accent-primary)">{children}</a>
