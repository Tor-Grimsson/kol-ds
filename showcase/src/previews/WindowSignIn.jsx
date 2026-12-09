import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { WindowSignIn } from '@kolkrabbi/kol-shell'

export const stage = 'md'

/* The sign-in window (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.16): the sides and the account are the host's; here
   Sign in and Request an invite, nothing sent */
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
      <Button size="sm" pressed={open} onClick={() => setOpen(!open)}>Sign in</Button>
      {open && (
        <WindowSignIn side={side} title={s.title} fields={s.fields} okLabel={s.ok} done={done}
          onSubmit={async () => { if (side === 'request') setDone('Request sent.'); else throw new Error('Wrong email or password.') }}
          footer={{ text: s.foot.text, link: s.foot.link, onPress: () => { setSide(s.foot.to); setDone('') } }} onClose={() => setOpen(false)} />
      )}
    </>
  )
}
