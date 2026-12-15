import { ModalProvider, useModal, Button } from '@kolkrabbi/kol-component'

export const stage = 'md'

function Triggers() {
  const { confirm, prompt } = useModal()
  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        onClick={() => confirm('Discard unsaved changes?')}
      >
        Confirm
      </Button>
      <Button
        size="sm"
        onClick={() =>
          confirm('Restore your last canvas?', { okLabel: 'Restore', cancelLabel: 'New file' })
        }
      >
        Custom labels
      </Button>
      <Button
        size="sm"
        onClick={() => prompt('Name this frame:', 'Untitled')}
      >
        Prompt
      </Button>
      <Button
        size="sm"
        onClick={() => prompt('Password:', '', { type: 'password', okLabel: 'Sign in' })}
      >
        Password
      </Button>
      <Button
        size="sm"
        onClick={() =>
          confirm('Web-optimise raster images?', {
            okLabel: 'Upload',
            options: [
              { id: 'optimise', label: 'Optimise', hint: '≤2560 px, ≤500 KB', defaultValue: true },
              { id: 'keepOriginals', label: 'Keep originals', hint: 'original/<name>', defaultValue: true },
            ],
          })
        }
      >
        Toggles
      </Button>
    </div>
  )
}

export const variants = ['default']

export default function UseModalPreview({ variant = 'default' }) {
  return (
    <ModalProvider>
      <Triggers />
    </ModalProvider>
  )
}

export function Card() {
  return (
    <ModalProvider>
      <Triggers />
    </ModalProvider>
  )
}
