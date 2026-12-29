import { installPointerFocus } from '@kolkrabbi/kol-framework'
import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

const BlockView = lazy(() => import('./blocks/BlockView.jsx'))

installPointerFocus()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {window.location.pathname.startsWith('/view/') ? <Suspense><BlockView /></Suspense> : <BrowserRouter><App /></BrowserRouter>}
  </StrictMode>,
)
