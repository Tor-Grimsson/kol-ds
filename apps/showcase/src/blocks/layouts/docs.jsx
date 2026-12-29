import { lazy } from 'react'
import { BrowserRouter } from 'react-router-dom'

const InChassis = lazy(() => import('./folio.jsx'))
const Alone = lazy(async () => {
  await import('../../../../docs/src/index.css')
  return import('../../../../docs/src/App.jsx')
})

export default function Docs({ variant = 'chassis', base }) {
  return variant === 'alone' ? <BrowserRouter basename={base}><Alone /></BrowserRouter> : <InChassis base={base} />
}
