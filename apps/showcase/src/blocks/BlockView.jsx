import { Suspense, lazy } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { viewAt } from './blocks.js'

const view = viewAt(window.location.pathname)
const Block = view && lazy(() => view.load().then((layout) => ({ default: layout })))
if (view && view.href !== window.location.pathname) window.history.replaceState(null, '', view.href)

/** One block or product alone on the page, for the preview's frame and for its own window. */
export default function BlockView() {
  if (!view) return null
  const { router, base, props } = view
  const block = <Suspense><Block {...props} {...(router ? {} : { base })} /></Suspense>
  return <div className="min-h-screen bg-[var(--kol-surface-primary)] text-emphasis">{router ? <BrowserRouter basename={base}>{block}</BrowserRouter> : block}</div>
}
