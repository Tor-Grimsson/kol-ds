import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { WindowSignIn } from '@kolkrabbi/kol-shell'

export const text = 'The sign-in window over the page, with its other side for a new account.'

const SIDES = {
  in: {
    title: 'Sign in',
    okLabel: 'Sign in',
    fields: [
      { id: 'email', placeholder: 'Email', type: 'email', autoComplete: 'email' },
      { id: 'password', placeholder: 'Password', type: 'password', autoComplete: 'current-password' },
    ],
    footer: { text: 'No account yet?', link: 'Create one', to: 'up' },
  },
  up: {
    title: 'Create account',
    okLabel: 'Create account',
    fields: [
      { id: 'name', placeholder: 'Name', autoComplete: 'name' },
      { id: 'email', placeholder: 'Email', type: 'email', autoComplete: 'email' },
      { id: 'password', placeholder: 'Password', type: 'password', autoComplete: 'new-password' },
    ],
    footer: { text: 'Have an account?', link: 'Sign in', to: 'in' },
  },
}

export default function Login() {
  const [open, setOpen] = useState(true)
  const [side, setSide] = useState('in')
  const s = SIDES[side]
  return (
    <div className="flex h-screen items-center justify-center">
      <Button size="md" variant="accent" onClick={() => setOpen(true)}>Sign in</Button>
      {open && (
        <WindowSignIn
          side={side}
          title={s.title}
          okLabel={s.okLabel}
          fields={s.fields}
          footer={{ text: s.footer.text, link: s.footer.link, onPress: () => setSide(s.footer.to) }}
          check={(v) => (v.email.includes('@') ? null : 'Enter your email.')}
          onSubmit={async () => setOpen(false)}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  )
}
