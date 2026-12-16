import { SignInPage } from '@kolkrabbi/kol-shell'

export const stage = 'full'

const CONNECTION = {
  session: async () => ({ signedIn: false }),
  signIn: async () => { throw new Error('Wrong password.') },
  signOut: async () => {},
  signInUrl: (next) => `/signin?next=${encodeURIComponent(next)}`,
}

export default function SignInPagePreview() {
  return <SignInPage connection={CONNECTION} allow={['https://record.kolkrabbi.io']} />
}
