import { useRef, useState } from 'react'
import { StickyNavCard } from '@kolkrabbi/kol-content'

export const title = 'In this article'
export const text = 'The sections of an article beside it, the one you are reading open. From the website.'
export const height = 384

const SECTIONS = [
  { id: 'grid', heading: 'The grid', body: 'Twelve columns, one gutter, and a baseline every text style sits on.' },
  { id: 'type', heading: 'The type', body: 'One sans and one mono, each with a ramp of sizes that step evenly.' },
  { id: 'colour', heading: 'The colour', body: 'Ink and paper first, then a few accents that each mean one thing.' },
]

export default function InThisArticle() {
  const body = useRef(null)
  const [at, setAt] = useState(0)
  const onScroll = () => {
    const box = body.current
    const tops = [...box.querySelectorAll('section')].map((s) => s.offsetTop - box.offsetTop)
    const i = tops.findLastIndex((t) => t <= box.scrollTop + 24)
    setAt(Math.max(0, i))
  }
  const go = (i) => {
    const box = body.current
    box.scrollTo({ top: box.querySelectorAll('section')[i].offsetTop - box.offsetTop, behavior: 'smooth' })
  }
  return (
    <div className="grid w-full max-w-[760px] grid-cols-[1fr_240px] gap-8">
      <div ref={body} onScroll={onScroll} className="h-[320px] overflow-y-auto pr-2">
        {SECTIONS.map((s) => (
          <section key={s.id} className="flex min-h-[320px] flex-col gap-2">
            <h3 className="kol-sans-heading-05">{s.heading}</h3>
            <p className="kol-sans-body-02 text-fg-64">{s.body}</p>
          </section>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {SECTIONS.map((s, i) => (
          <StickyNavCard key={s.id} heading={s.heading} body={s.body} index={i} isActive={i === at} collapsed={i !== at} onClick={() => go(i)} />
        ))}
      </div>
    </div>
  )
}
