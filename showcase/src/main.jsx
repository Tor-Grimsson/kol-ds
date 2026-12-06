import { hideLoaderApp, installPointerFocus } from '@kolkrabbi/kol-framework'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { GroupingProvider } from './lib/grouping.jsx'
import { FrontmatterProvider } from './lib/frontmatter.jsx'
import './index.css'

/* no ring on a control the pointer pressed, under kolbox; Tab rings */
installPointerFocus()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GroupingProvider>
      <FrontmatterProvider>
        <App />
      </FrontmatterProvider>
      </GroupingProvider>
    </BrowserRouter>
  </StrictMode>,
)

/* the app loader (written into index.html by `loaderApp()`) leaves once React has painted */
hideLoaderApp()
