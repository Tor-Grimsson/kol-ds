import { useState, useSyncExternalStore } from 'react'
import { useModal } from '@kolkrabbi/kol-component'
import SettingsAccount from './SettingsAccount.jsx'
import WindowSignIn from './WindowSignIn.jsx'

/**
 * The account client: an open app's account connection (`AccountConnection` in connection.js) with the account itself,
 * so a screen shows who is signed in from its first draw.
 *
 * @typedef {Object} AccountClient
 * @property {(values: { email: string, password: string }) => Promise<*>} signIn  a throw's `message` shows in the form
 * @property {() => Promise<*>} signOut                 awaits the server; throws when the server did not sign out
 * @property {() => ({ name?: string, email: string, avatar?: string }|null)} current  who is signed in, or null; the same object until it changes
 * @property {(tell: Function) => Function} subscribe   calls `tell` on every change; answers its own undo
 * @property {(change: { name?: string, avatar?: string|null }) => Promise<*>} update  writes the account
 */

const FIELDS = [
  { id: 'email', placeholder: 'Email', type: 'email', autoComplete: 'email' },
  { id: 'password', placeholder: 'Password', type: 'password', autoComplete: 'current-password' },
]

/* a picked picture as a 256 square, cut from its middle */
async function squarePicture(file) {
  const image = await createImageBitmap(file)
  const side = Math.min(image.width, image.height)
  const canvas = Object.assign(document.createElement('canvas'), { width: 256, height: 256 })
  canvas.getContext('2d').drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, 256, 256)
  image.close()
  return canvas.toDataURL('image/webp', 0.85)
}

/**
 * useAccount: An open app's account, wired: the chip and its menu on Home's rail, the sign-in window and the Account
 * tab. The law is `docs/documentation/04-compositions/31-sign-in.md`; invites are fxr's and are not drawn.
 *
 *   const account = useAccount(client, { onSettings: () => openSettings('account') })
 *   <HomeRail {...account.chip} … />
 *   <HubSettingsRail frame="window" account={account.settings} … />
 *   {account.window}
 *
 * Called once, in the app's frame, since it holds whether the window is open. A sign-out the server refused shows its
 * message and leaves the account signed in.
 *
 * @param {AccountClient} client        made once, outside the component
 * @param {Object}   options
 * @param {Function} options.onSettings  opens Settings on its Account tab
 * @returns {{ user: Object|null, chip: { account: Object, accountMenu: Array }, settings: Object|undefined, window: import('react').ReactNode, signIn: Function, signOut: () => Promise<boolean> }}
 */
export function useAccount(client, { onSettings }) {
  const user = useSyncExternalStore(client.subscribe, client.current, () => null)
  const modal = useModal()
  const [signingIn, setSigningIn] = useState(false)
  const signIn = () => setSigningIn(true)
  const signOut = async () => {
    try { await client.signOut(); return true } catch (error) { modal.alert(error.message); return false }
  }
  const who = user?.name || user?.email
  return {
    user,
    signIn,
    signOut,
    chip: {
      account: { name: who ?? 'Not signed in', initial: who?.[0], picture: user?.avatar ?? undefined },
      accountMenu: user
        ? [[{ label: who, icon: 'user', disabled: true }, { label: 'Account settings…', icon: 'gear', run: () => onSettings() }], [{ label: 'Sign out', run: signOut }]]
        : [{ title: 'Not signed in', rows: [{ label: 'Sign in…', icon: 'user', run: signIn }] }],
    },
    settings: user ? {
      content: (
        <SettingsAccount account={user} invites={false}
          onName={(name) => client.update({ name })}
          onPicture={async (file) => client.update({ avatar: await squarePicture(file) })}
          onRemovePicture={() => client.update({ avatar: null })} />
      ),
    } : undefined,
    window: signingIn
      ? <WindowSignIn title="Sign in" fields={FIELDS} okLabel="Sign in" onSubmit={async (values) => { await client.signIn(values); setSigningIn(false) }} onClose={() => setSigningIn(false)} />
      : null,
  }
}
