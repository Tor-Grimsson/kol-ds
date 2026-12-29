import { CanvasEditor } from '@kolkrabbi/kol-component'

export const title = 'Letterbox'
export const text = 'Without `panEnabled` the frame only fits its box, at the `aspect` you pick.'
export const fill = true
export const height = 384

export default function Example({ aspect = '4:5' }) {
  return (
    <div className="h-96 w-full overflow-hidden bg-ui-field">
      <CanvasEditor aspect={aspect} bgColor="var(--kol-surface-primary)" />
    </div>
  )
}
