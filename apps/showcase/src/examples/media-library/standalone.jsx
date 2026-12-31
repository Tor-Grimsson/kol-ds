import { MediaLibrary, ModalProvider } from '@kolkrabbi/kol-component'
import { mediaClient } from '../../samples/media.js'

export const title = 'Standalone'
export const text = 'The whole library as an app of its own, with its name, its buckets and its settings.'
export const height = 480
export const fill = true

export default function Example() {
  return (
    <ModalProvider>
      <div className="w-full min-w-0">
        <MediaLibrary variant="explorer" client={mediaClient} title="Media" bucketLevel
          defaults={{ columnHeight: 288 }} settingsKey={null} searchKey={null} className="px-8 py-6 mobile:px-(--kol-phone-margin)" />
      </div>
    </ModalProvider>
  )
}
