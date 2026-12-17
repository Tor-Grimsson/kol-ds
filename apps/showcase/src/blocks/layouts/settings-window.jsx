import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { HubSettingsRail, SettingsAccount } from '@kolkrabbi/kol-shell'

export const text = 'The settings window, open on its Account tab: the picture, the name and the email.'

const SHORTCUTS = [
  { section: 'General', items: [
    { id: 'settings', label: 'Open settings', combo: '⌘,' },
    { id: 'search', label: 'Search', combo: '⌘K' },
  ] },
]

export default function SettingsWindow() {
  const [open, setOpen] = useState(true)
  const [tab, setTab] = useState('account')
  const [account, setAccount] = useState({ name: 'Ada Lovelace', email: 'ada@example.com', avatar: '/samples/photos/tt-03.jpg' })
  return (
    <div className="flex h-screen items-center justify-center">
      <Button size="md" onClick={() => setOpen(true)}>Settings</Button>
      <HubSettingsRail
        frame="window"
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        tab={tab}
        onTabChange={setTab}
        display={{ style: false, styleDefault: 'kolbox' }}
        shortcuts={SHORTCUTS}
        account={{
          content: (
            <SettingsAccount invites={false}
              account={account}
              onName={async (name) => setAccount((a) => ({ ...a, name }))}
              onPicture={async (file) => setAccount((a) => ({ ...a, avatar: URL.createObjectURL(file) }))}
              onRemovePicture={async () => setAccount((a) => ({ ...a, avatar: null }))}
            />
          ),
        }}
      />
    </div>
  )
}
