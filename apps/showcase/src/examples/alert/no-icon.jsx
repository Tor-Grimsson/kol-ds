import { useState } from 'react'
import { Alert } from '@kolkrabbi/kol-component'

export const title = 'Without an icon'

export default function AlertNoIcon() {
  const [shown, setShown] = useState(true)
  return shown && <Alert className="max-w-md" icon={null} title="Read only" description="You can look at this file. Ask its owner to edit it." onClose={() => setShown(false)} />
}
