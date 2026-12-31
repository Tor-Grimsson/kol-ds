import { SignInPage } from '@kolkrabbi/kol-shell'

export const title = 'Basic'
export const text = 'The form in a window, on the sunken ground with its dots. A wrong password shows in the form.'
export const fill = true
export const height = 480

const connection = { signIn: async () => { throw new Error('Wrong password.') } }

export default function Example() {
  return <SignInPage connection={connection} className="min-h-[480px]! w-full" />
}
