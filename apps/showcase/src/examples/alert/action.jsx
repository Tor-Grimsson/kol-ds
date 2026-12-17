import { useState } from 'react'
import { Alert, Button } from '@kolkrabbi/kol-component'

export const title = 'With a button'
export const text = 'Put one control at the right with `action`.'

export default function AlertAction() {
  const [shown, setShown] = useState(true)
  return shown && <Alert className="max-w-md" title="A new version is ready" description="It opens the next time you start." action={<Button size="md" variant="outline">Restart</Button>} onClose={() => setShown(false)} />
}
