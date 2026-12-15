import { MenuFloatRows } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function MenuFloatRowsPreview() {
  return (
    <div className="kol-more-sheet w-fit" style={{ minWidth: 220 }}>
      <MenuFloatRows
        actions={[{ label: 'New File', icon: 'plus', onPress: () => {} }]}
        items={[
          { path: '#library', icon: 'nav-library', label: 'Library' },
          { path: '#settings', icon: 'nav-settings', label: 'Settings' },
        ]}
        active="#library"
        onPick={() => {}}
      />
    </div>
  )
}
