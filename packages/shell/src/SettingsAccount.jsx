import { useEffect, useRef, useState } from 'react'
import { Avatar, Button, Input, LabeledControl, LabeledControlSection } from '@kolkrabbi/kol-component'
import Icon from '@kolkrabbi/kol-component/utilities/kolboxGlyph'
import { MobileSettingsRow } from './PhoneScreens.jsx'

/* taxonomy-ok: organism — the account's rows, LabeledControlSections on the desk, MobileSettingsRows on a phone */
/**
 * SettingsAccount — the signed-in account's rows in Settings, from kol-fxr's `editor/shell/windows/Profile.jsx` and the
 * phone's `AccountRows` (`editor/mobile/screens/ScreenSettings.jsx`), one part for both (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.16). Profile: the picture (choose one; on the desk a hover × removes it, on a phone
 * Remove), the name (saved on Enter or leaving the field) and the email. Invites: a new invite link, and the open requests
 * from people who asked for one, each turned into its own link. A link is shown to copy; nothing is sent. Every change is
 * the host's (kol-fxr writes its account); a throw shows its message under the rows.
 *
 * @param {Object}   account  { name, email, avatar (an image URL) }
 * @param {Function} onName  (name) => Promise
 * @param {Function} onPicture  (file) => Promise
 * @param {Function} onRemovePicture  () => Promise
 * @param {Function} onNewLink  () => Promise<url>
 * @param {Object[]} requests  [{ id, name, email }]
 * @param {Function} onInvite  (id) => Promise<url>
 * @param {boolean}  touch  a phone's rows (MobileSettingsRow, the finger's size) in place of the desk's two sections
 */
const FIELD = 'h-11 w-44 min-w-0 rounded-[10px] bg-(--kol-oq-08) px-3 text-[15px] leading-[18px] text-surface-on-primary outline-none'
const Press = (props) => <Button size="lg" {...props} />
const HELP = 'text-[11px] leading-[15px]'
const LABEL = 'text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)]'

/* the state both layouts share: the name being typed, the links made, the error */
function useAccountRows({ account, onName, onPicture, onRemovePicture, onNewLink, onInvite }) {
  const fileRef = useRef(null)
  const [name, setName] = useState(account.name ?? '')
  const [link, setLink] = useState(null)
  const [links, setLinks] = useState({})
  const [error, setError] = useState('')
  useEffect(() => { setName(account.name ?? '') }, [account.name])
  const run = async (fn) => { setError(''); try { await fn() } catch (err) { setError(err.message) } }
  return {
    fileRef, name, setName, link, links, error, run,
    saveName: () => { if (name.trim() !== (account.name ?? '')) run(() => onName?.(name)) },
    pick: (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) run(() => onPicture?.(f)) },
    remove: () => run(() => onRemovePicture?.()),
    newLink: () => run(async () => setLink(await onNewLink?.())),
    invite: (id) => run(async () => { const url = await onInvite?.(id); setLinks((m) => ({ ...m, [id]: url })) }),
  }
}

function TouchRows({ account, requests, ...rest }) {
  const a = useAccountRows({ account, ...rest })
  const linkField = (url) => <input aria-label="Invite link" readOnly value={url} onFocus={(e) => e.target.select()} className={FIELD} />
  return (
    <>
      <MobileSettingsRow label="Picture">
        <span className="flex items-center gap-2">
          {account.avatar && <Press onClick={a.remove}>Remove</Press>}
          <Press onClick={() => a.fileRef.current?.click()}>Upload</Press>
          <input ref={a.fileRef} type="file" accept="image/*" className="hidden" onChange={a.pick} />
        </span>
      </MobileSettingsRow>
      <MobileSettingsRow label="Name">
        <input aria-label="Name" className={FIELD} value={a.name} onChange={(e) => a.setName(e.target.value)} onBlur={a.saveName} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }} />
      </MobileSettingsRow>
      <MobileSettingsRow label="Email"><span className="truncate text-[15px] leading-[18px] text-oq-64">{account.email}</span></MobileSettingsRow>
      <MobileSettingsRow label="Invite"><Press onClick={a.newLink}>New invite link</Press></MobileSettingsRow>
      {a.link && <MobileSettingsRow label="Link">{linkField(a.link)}</MobileSettingsRow>}
      {requests.map((r) => (
        <MobileSettingsRow key={r.id} label={r.name || r.email}>
          {a.links[r.id] ? linkField(a.links[r.id]) : <Press onClick={() => a.invite(r.id)}>Invite</Press>}
        </MobileSettingsRow>
      ))}
      {a.error && <p className="m-0 text-[13px] leading-[16px] text-ui-error" role="alert">{a.error}</p>}
    </>
  )
}

function Profile({ account, ...rest }) {
  const a = useAccountRows({ account, ...rest })
  return (
    <LabeledControlSection variant="editor" label="Profile">
      <LabeledControl variant="kolbox" horizontal label="Picture" labelWidth={160}>
        <div className="flex min-w-0 flex-1 items-center gap-2" data-profile-picture>
          {account.avatar
            ? <Avatar size="sm" initial="" src={account.avatar} alt={account.name} removeLabel="Remove picture" onRemove={a.remove} />
            : <Icon name="user" />}
          <Button variant="kolbox" onClick={() => a.fileRef.current?.click()}>Upload</Button>
          <input ref={a.fileRef} type="file" accept="image/*" className="hidden" onChange={a.pick} />
        </div>
      </LabeledControl>
      <LabeledControl variant="kolbox" horizontal label="Name" labelWidth={160}>
        {/* the 24 field the other Settings rows use; its value is mono by default (a number field), a name reads in sans */}
        <Input variant="kolbox" aria-label="Name" className="min-w-0 flex-1 [&_.kol-input-value]:font-sans" value={a.name} onChange={(e) => a.setName(e.target.value)} onBlur={a.saveName} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }} />
      </LabeledControl>
      <LabeledControl variant="kolbox" horizontal label="Email" labelWidth={160}>
        <span className={`min-w-0 flex-1 truncate ${LABEL} text-surface-on-primary`}>{account.email}</span>
      </LabeledControl>
      {a.error && <p className={`${HELP} text-ui-error`} role="alert">{a.error}</p>}
    </LabeledControlSection>
  )
}

function Invites({ account, requests, ...rest }) {
  const a = useAccountRows({ account, ...rest })
  const linkField = (url) => <Input variant="kolbox" aria-label="Invite link" readOnly value={url} onFocus={(e) => e.target.select()} className="min-w-0 flex-1 [&_.kol-input-value]:font-sans" />
  return (
    <LabeledControlSection variant="editor" label="Invites">
      <LabeledControl variant="kolbox" horizontal label="Invite" labelWidth={160}>
        <Button variant="kolbox" className="min-w-0 flex-1" onClick={a.newLink}>New invite link</Button>
      </LabeledControl>
      {a.link && <LabeledControl variant="kolbox" horizontal label="Link" labelWidth={160}>{linkField(a.link)}</LabeledControl>}
      {requests.map((r) => (
        <LabeledControl variant="kolbox" horizontal key={r.id} label={r.name || r.email} labelWidth={160}>
          {a.links[r.id]
            ? linkField(a.links[r.id])
            : (
              <span className="flex min-w-0 flex-1 items-center gap-2">
                {r.name && <span className={`min-w-0 truncate ${HELP} text-oq-64`}>{r.email}</span>}
                <Button variant="kolbox" className="ml-auto" onClick={() => a.invite(r.id)}>Invite</Button>
              </span>
            )}
        </LabeledControl>
      ))}
      {a.error && <p className={`${HELP} text-ui-error`} role="alert">{a.error}</p>}
    </LabeledControlSection>
  )
}

export default function SettingsAccount({ account, requests = [], touch = false, ...handlers }) {
  if (!account) return null
  if (touch) return <TouchRows account={account} requests={requests} {...handlers} />
  return (
    <>
      <Profile account={account} {...handlers} />
      <Invites account={account} requests={requests} {...handlers} />
    </>
  )
}
