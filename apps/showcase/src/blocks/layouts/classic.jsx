import { BrowserRouter } from 'react-router-dom'
import Layouts from '../../../../layouts/src/App.jsx'
import MediaHub from '../../../../layouts/src/media/App.jsx'
import StudioHub from '../../../../layouts/src/studio/App.jsx'
import '../../../../layouts/src/index.css'

const HUBS = { hub: MediaHub, studio: StudioHub }

export default function Classic({ variant = 'shell', base }) {
  const Hub = HUBS[variant]
  return Hub ? <BrowserRouter basename={base}><Hub /></BrowserRouter> : <Layouts base={base} chooser={false} />
}
