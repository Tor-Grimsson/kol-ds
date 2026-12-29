import { ModalProvider } from '@kolkrabbi/kol-component/molecules/Modal'
import App from '../../../../media/src/App.jsx'
import '../../../../media/src/index.css'

export default function Media() {
  return <ModalProvider><App startSkin="kolbox" /></ModalProvider>
}
