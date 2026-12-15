import { SettingsAccount } from '@kolkrabbi/kol-shell'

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
    </div>
  )
}

export function examples() {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <div className="flex w-[378px] flex-col"><SettingsAccount touch account={ACCOUNT} requests={REQUESTS} {...HANDLERS} /></div>
    </div>
  )
}
