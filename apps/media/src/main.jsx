import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ModalProvider } from '@kolkrabbi/kol-component/molecules/Modal'
import './index.css'
import App from './App.jsx'
import { installPointerFocus } from '@kolkrabbi/kol-framework'

/* a ring on Tab only: no ring on a control the pointer pressed, nor where an Escape hands the focus back (kol-framework) */
installPointerFocus()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* the KOL dialog for every prompt/confirm — the explorer's verbs and the upload question */}
    <ModalProvider>
      <App />
    </ModalProvider>
  </StrictMode>,
)
