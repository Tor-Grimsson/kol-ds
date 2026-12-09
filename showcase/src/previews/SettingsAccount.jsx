import { SettingsAccount } from '@kolkrabbi/kol-shell'

/* The signed-in account's rows in Settings (kol-fxr's Profile and the phone's AccountRows, plan-2026-12-09-fxr-forks-home
   3.16): the account is the host's; here one with two invite requests, nothing sent. The desk's two sections, then a
   phone's rows */
const ACCOUNT = { name: 'Tor', email: 'tor@example.com', avatar: null }
const REQUESTS = [{ id: 'r1', name: 'Anna', email: 'anna@example.com' }, { id: 'r2', name: '', email: 'bjorn@example.com' }]
const HANDLERS = {
  onName: async () => {}, onPicture: async () => {}, onRemovePicture: async () => {},
  onNewLink: async () => 'https://example.com/join?invite=preview', onInvite: async (id) => `https://example.com/join?invite=${id}`,
}

export default function SettingsAccountPreview() {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <div className="flex w-[448px] flex-col"><SettingsAccount account={ACCOUNT} requests={REQUESTS} {...HANDLERS} /></div>
      <div className="flex w-[378px] flex-col"><SettingsAccount touch account={ACCOUNT} requests={REQUESTS} {...HANDLERS} /></div>
    </div>
  )
}
