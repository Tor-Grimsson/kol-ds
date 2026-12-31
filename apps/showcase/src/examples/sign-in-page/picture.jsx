import { SignInPage } from '@kolkrabbi/kol-shell'

export const title = 'A picture'
export const text = 'The host hands its own picture as `picture`. It lies under a dark wash.'
export const fill = true
export const height = 480

const connection = { signIn: async () => { throw new Error('Wrong password.') } }

export default function Example() {
  return <SignInPage connection={connection} picture="/samples/photos/tt-02.jpg" className="min-h-[480px]! w-full"
    fields={[{ id: 'email', placeholder: 'Email', type: 'email' }, { id: 'password', placeholder: 'Password', type: 'password' }]}
    footer={{ text: 'No account?', link: 'Request an invite' }} />
}
