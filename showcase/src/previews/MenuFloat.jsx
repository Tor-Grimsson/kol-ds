import { MenuFloat, MenuFloatRows } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* a float card with a nested level: Randomiser opens its own rows in the card's place, under a Back row */
export default function MenuFloatPreview() {
  return (
    <div className="kol-more-sheet w-fit" style={{ minWidth: 220 }}>
      <MenuFloat cardClass="kol-more-sheet" onLeaf={() => {}} title="Labs">
        <MenuFloatRows actions={[
          { label: 'Editor', icon: 'desktop', onPress: () => {} },
          { label: 'Randomiser', icon: 'refresh', sub: [{ label: 'Generate', icon: 'shuffle', onPress: () => {} }, { label: 'Effects', icon: 'layers', onPress: () => {} }] },
          { label: 'Morph', icon: 'swap', onPress: () => {} },
        ]} />
      </MenuFloat>
    </div>
  )
}
