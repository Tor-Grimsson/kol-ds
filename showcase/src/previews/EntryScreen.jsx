import { useState } from 'react'
import { Button, EntryScreen, CategoryScreen, EffectScreen, SourceScreen } from '@kolkrabbi/kol-component'

/* The randomiser's cards on the dim (kol-fxr's, plan-2026-12-08-ds-owns-the-ui 3.2): Open, then Generate leads to the
   generator list, Effects to the source card, and the source card's From library to the effect list. The generators and
   effects are sample entries; the host's are its engines' */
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
