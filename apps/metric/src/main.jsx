import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './fixtures.js'
import './index.css'
import App from './App.jsx'
import { installPointerFocus } from '@kolkrabbi/kol-framework'

installPointerFocus()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
