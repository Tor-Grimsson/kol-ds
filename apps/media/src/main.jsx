import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ModalProvider } from '@kolkrabbi/kol-component/molecules/Modal'
import './index.css'
import App from './App.jsx'
import { installPointerFocus } from '@kolkrabbi/kol-framework'

installPointerFocus()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ModalProvider>
      <App />
    </ModalProvider>
  </StrictMode>,
)
