import { useState } from 'react'
import { Button, EntryScreen, CategoryScreen, EffectScreen, SourceScreen } from '@kolkrabbi/kol-component'

export const frame = 720

const GENERATORS = [{ label: 'Waves' }, { label: 'Grid' }, { label: 'Orbits' }]
const CATEGORIES = [
  { id: 'blur', label: 'Blur', filters: [{ id: 'gaussian', label: 'Gaussian' }, { id: 'motion', label: 'Motion' }] },
  { id: 'color', label: 'Color', filters: [{ id: 'duotone', label: 'Duotone' }] },
]

export default function EntryScreenPreview() {
  const [screen, setScreen] = useState(null)
  const close = () => setScreen(null)
  return (
    <>
      <Button onClick={() => setScreen('entry')}>Open the randomiser</Button>
      {screen === 'entry' && <EntryScreen onGenerate={() => setScreen('category')} onEffects={() => setScreen('source')} onDismiss={close} />}
      {screen === 'category' && <CategoryScreen generators={GENERATORS} onPick={close} onBack={() => setScreen('entry')} onDismiss={close} />}
      {screen === 'source' && <SourceScreen onLibrary={() => setScreen('effect')} onFile={close} onCamera={() => Promise.reject(new Error('not available'))} onBack={() => setScreen('entry')} />}
      {screen === 'effect' && <EffectScreen categories={CATEGORIES} onPick={close} onBack={() => setScreen('source')} />}
    </>
  )
}
