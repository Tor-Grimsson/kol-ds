import { useState } from 'react'
import { Alert } from '@kolkrabbi/kol-component'

export const title = 'Danger'
export const text = 'Pass `danger` for an error or a warning.'

export default function AlertDanger() {
  const [shown, setShown] = useState(true)
  return shown && <Alert className="max-w-md" danger icon="alert-triangle" title="The upload failed" description="The file is larger than 50 MB. Make it smaller and try again." onClose={() => setShown(false)} />
}
