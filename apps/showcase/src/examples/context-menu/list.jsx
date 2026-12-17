import { ContextMenu, MenuList, useContextMenu } from '@kolkrabbi/kol-component'

export const title = 'List'
export const text = 'One menu serves a whole list: `openAt` takes the row, and `children` as a function gets it back.'

const FILES = ['Cover.png', 'Notes.md', 'Plan.pdf']

export default function ContextMenuList() {
  const menu = useContextMenu()
  return (
    <>
      <ul className="flex w-64 flex-col gap-1">
        {FILES.map((f) => (
          <li key={f} onContextMenu={(e) => menu.openAt(e, f)} className="kol-field-label flex h-8 items-center rounded-[var(--kol-radius-8)] bg-(--kol-ui-field) px-3 text-(--kol-fg-strong)">{f}</li>
        ))}
      </ul>
      <ContextMenu menu={menu}>
        {(file) => <MenuList items={[{ heading: file }, { label: 'Open' }, { label: 'Rename' }, { divider: true }, { label: 'Delete', tone: 'danger' }]} />}
      </ContextMenu>
    </>
  )
}
