import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { WindowSignIn } from '@kolkrabbi/kol-shell'

export const stage = 'md'

const SIDES = {
  in: { title: 'Sign in', ok: 'Sign in', fields: [{ id: 'email', placeholder: 'Email', type: 'email' }, { id: 'password', placeholder: 'Password', type: 'password' }], foot: { text: "Don't have an account?", link: 'Sign up', to: 'request' } },
  request: { title: 'Request an invite', ok: 'Request', fields: [{ id: 'name', placeholder: 'Name' }, { id: 'email', placeholder: 'Email', type: 'email' }], foot: { text: 'Already have an account?', link: 'Sign in', to: 'in' } },
}

export default function WindowSignInPreview() {
  const [open, setOpen] = useState(false)
  const [side, setSide] = useState('in')
  const [done, setDone] = useState('')
  const s = SIDES[side]
  return (
    <>
      <Button size="xs" aria-expanded={open} onClick={() => setOpen(!open)}>Sign in</Button>
      {open && (
        <WindowSignIn side={side} title={s.title} fields={s.fields} okLabel={s.ok} done={done}
          onSubmit={async () => { if (side === 'request') setDone('Request sent.'); else throw new Error('Wrong email or password.') }}
          footer={{ text: s.foot.text, link: s.foot.link, onPress: () => { setSide(s.foot.to); setDone('') } }} onClose={() => setOpen(false)} />
      )}
    </>
  )
}
