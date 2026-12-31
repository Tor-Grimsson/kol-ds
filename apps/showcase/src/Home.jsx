import { useContext, useLayoutEffect } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { Button, SectionHero } from '@kolkrabbi/kol-component'
import { ShellContentWidthContext, ShellNavCollapsedContext, ShellTocCollapsedContext } from '@kolkrabbi/kol-shell'
import { SECTIONS, hrefOf, pagesIn } from './catalog.js'
import { pageOf } from './content.js'

const COMPONENTS = SECTIONS.find((s) => s.id === 'components')
const CORE = ['Atoms', 'Molecules', 'Organisms', 'Charts', 'Navigation', 'Files']
const EMPTY = [148, 268, 210, 184, 232, 160, 200, 252, 168, 220, 190]

/** A place on the wall with no component in it yet. */
const Ghost = ({ h }) => (
  <div aria-hidden="true" className="mb-5 break-inside-avoid rounded border border-fg-08 p-4" style={{ height: h }}>
    <div className="mb-4 h-2 w-1/3 rounded-full bg-fg-08" />
    <div className="flex flex-col gap-2">
      <div className="h-2 w-full rounded-full bg-fg-04" />
      <div className="h-2 w-5/6 rounded-full bg-fg-04" />
      <div className="h-2 w-2/3 rounded-full bg-fg-04" />
    </div>
  </div>
)

/** The front door: no rails, the hero, then Core live on one wall. */
export default function Home() {
  const navigate = useNavigate()
  const setWidth = useContext(ShellContentWidthContext)
  const setNav = useContext(ShellNavCollapsedContext)
  const setToc = useContext(ShellTocCollapsedContext)
  useLayoutEffect(() => {
    setWidth?.('none'); setNav?.(true); setToc?.(true)
    return () => { setWidth?.('canvas'); setNav?.(false); setToc?.(false) }
  }, [setWidth, setNav, setToc])

  return (
    <>
      <SectionHero
        height="pt-10 pb-16 md:pt-12 md:pb-20"
        background="none"
        panelMaxWidth="max-w-none"
        headline="The design system for KOL tools."
        headlineSize="display-01"
        body="A small set of source-available React components, installed from npm."
        slotClass={{ body: 'max-w-[var(--kol-content-measure)]', actions: 'justify-center' }}
        actions={<>
          <Button size="md" variant="accent" iconRight="arrow-right" onClick={() => navigate('/docs')}>Get started</Button>
          <Button size="md" onClick={() => navigate('/components')}>Browse components</Button>
        </>}
        className="text-center max-md:[&>div]:px-0"
      />
      <section className="mx-auto max-w-[var(--kol-content-shell)] gap-5 pb-24 [columns:4_20rem]">
        {pagesIn(COMPONENTS).filter(({ group }) => CORE.includes(group)).map(({ name }) => {
          const { title, examples: [first] } = pageOf(name)
          return first && (
            <div key={name} className="mb-5 break-inside-avoid overflow-hidden rounded border border-fg-08 p-4">
              <RouterLink to={hrefOf(COMPONENTS, name)} className="kol-ui-body mb-3 block w-fit text-emphasis underline-offset-4 hover:underline">{title}</RouterLink>
              <first.Demo />
            </div>
          )
        })}
        {EMPTY.map((h, i) => <Ghost key={i} h={h} />)}
      </section>
    </>
  )
}
