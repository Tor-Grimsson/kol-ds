import { useState } from 'react'
import { Alert } from '@kolkrabbi/kol-component'

export default function AlertBasic() {
  const [shown, setShown] = useState(true)
  const [font, setFont] = useState(true)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {shown && <Alert icon="check" title="Changes saved" description="Everyone with the link sees them now." onClose={() => setShown(false)} />}
      {font && <Alert title="A new font is in" description="Inter Display is in the type menu. Your text keeps the font it had." onClose={() => setFont(false)} />}
    </div>
  )
}
