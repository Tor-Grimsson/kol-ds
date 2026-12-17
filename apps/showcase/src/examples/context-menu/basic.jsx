import { ContextMenu, MenuList, useContextMenu } from '@kolkrabbi/kol-component'

const ITEMS = [
  { heading: 'Page' },
  { label: 'Back', icon: 'arrow-left', kbd: '⌘[' },
  { label: 'Forward', icon: 'arrow-right', kbd: '⌘]', disabled: true },
  { label: 'Reload', icon: 'refresh', kbd: '⌘R' },
  { label: 'Save as', icon: 'download', items: [{ label: 'Page' }, { label: 'Picture' }] },
  { divider: true },
  { heading: 'View' },
  { label: 'Show the grid', checked: true },
  { label: 'Show the rulers', checked: false },
  { divider: true },
  { label: 'Delete the page', icon: 'trash', tone: 'danger', kbd: '⌫' },
]

export default function ContextMenuBasic() {
  const menu = useContextMenu()
  return (
    <>
      <div onContextMenu={menu.openAt} className="kol-field-label flex min-h-56 w-full items-center justify-center self-stretch rounded-[var(--kol-radius-12)] bg-(--kol-ui-field) text-(--kol-fg-body)">
        Right-click here
      </div>
      <ContextMenu menu={menu}><MenuList items={ITEMS} /></ContextMenu>
    </>
  )
}
