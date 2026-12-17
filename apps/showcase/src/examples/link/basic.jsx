import { useState } from 'react'
import { Link } from '@kolkrabbi/kol-component'

export const title = 'Link in a line of text'
export const text = 'A press does what `onClick` says; with an `href` it goes to that address.'

export default function LinkBasic() {
  const [sent, setSent] = useState(false)
  return (
    <p className="kol-field-description m-0 text-(--kol-fg-body)">
      {sent ? 'We sent you a link.' : <>Forgot your password? <Link onClick={() => setSent(true)}>Reset it</Link></>}
    </p>
  )
}
