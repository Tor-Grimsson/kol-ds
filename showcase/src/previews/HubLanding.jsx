import { useState } from 'react'
import { HubLanding } from '@kolkrabbi/kol-shell'

export const frame = 720

export const stage = 'full'

const FORM = {
  title: 'Sign in',
  fields: [{ id: 'email', placeholder: 'Email', autoComplete: 'email' }, { id: 'password', placeholder: 'Password', type: 'password', autoComplete: 'current-password' }],
  okLabel: 'Sign in',
  footer: { text: "Don't have an account?", link: 'Sign up', onPress: () => {} },
  onSubmit: async () => {},
}

export default function HubLandingPreview() {
  const [open, setOpen] = useState(false)
  return (
    <HubLanding
      app={{ name: 'Shell' }}
      stage={<img src="/samples/photos/tt-01.jpg" alt="" className="size-full object-cover" />}
      action={{ label: 'New', onClick: () => {} }}
      signInAction={{ label: 'Sign in', icon: 'user', onPress: () => setOpen(true) }}
      signInForm={{ ...FORM, open, onClose: () => setOpen(false) }}
      chromes={[{ icon: 'home-01', label: 'Home', onPress: () => {} }, { icon: 'grid', label: 'Library', onPress: () => {} }]}
    />
  )
}
