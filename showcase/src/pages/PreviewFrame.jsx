import { useParams, useSearchParams } from 'react-router-dom'
import { PREVIEWS } from '../lib/previews-registry.js'
import { GROUNDS } from '../lib/PreviewCard.jsx'
import ErrorBoundary from '../lib/ErrorBoundary.jsx'

const COLUMN = {
  sm: 'mx-auto flex w-full max-w-[20rem] flex-col gap-4 p-10',
  md: 'mx-auto flex w-full max-w-[28rem] flex-col gap-4 p-10',
  lg: 'mx-auto flex w-full max-w-[40rem] flex-col gap-4 p-10',
}

/** PreviewFrame — /components/preview/:name, a framed preview on a bare page (the iframe's src). The
 *  preview owns the whole viewport: a fixed rail, a 100vh scaffold or an overlay lands here, not over
 *  the showcase. The address carries the picked axes, Show all (`all`) and the Background (`ground`). */
export default function PreviewFrame() {
  const { name } = useParams()
  const [params] = useSearchParams()
  const entry = PREVIEWS[name]
  if (!entry?.Component) return <p className="kol-mono-14 text-meta p-6">No preview named “{name}”.</p>
  const { all, ground, ...props } = Object.fromEntries(params)
  const { Component: C, examples: Examples } = entry
  const one = <ErrorBoundary><C {...props} /></ErrorBoundary>
  const more = all && Examples ? <ErrorBoundary><Examples {...props} /></ErrorBoundary> : null
  const body = more && entry.showAll === 'replace' ? more : <>{one}{more}</>
  const bg = GROUNDS[ground] ?? (ground ? '' : GROUNDS.primary)
  return (
    <div key={params.toString()} className={`min-h-dvh w-full ${bg}`} style={bg ? undefined : { backgroundColor: ground }}>
      {COLUMN[entry.stage] ? <div className={COLUMN[entry.stage]}>{body}</div> : body}
    </div>
  )
}
