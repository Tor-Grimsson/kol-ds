import { AccountForm } from '@kolkrabbi/kol-shell'

const FORM = {
  title: 'Sign in',
  fields: [{ id: 'email', placeholder: 'Email', autoComplete: 'email' }, { id: 'password', placeholder: 'Password', type: 'password', autoComplete: 'current-password' }],
  okLabel: 'Sign in',
  footer: { text: "Don't have an account?", link: 'Sign up', onPress: () => {} },
  onSubmit: async () => {},
}

export default function AccountFormPreview() {
  return <AccountForm {...FORM} />
}

export function examples() {
  return (
    <div className="kol-overlay-surface w-[340px] max-w-full rounded-[var(--kol-radius-12)] bg-surface-secondary p-5">
      <AccountForm {...FORM} />
    </div>
  )
}
