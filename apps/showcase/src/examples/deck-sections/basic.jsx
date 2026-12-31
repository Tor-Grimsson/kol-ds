import { useState } from 'react'
import { DeckSections } from '@kolkrabbi/kol-component'
import { DECK, DOC, engine } from '../../samples/deck.js'

export const height = 480

export default function Example() {
  const [doc, setDoc] = useState(DOC)
  const patchLayers = (patch) => setDoc({ ...doc, layers: doc.layers.map((l) => ({ ...l, ...patch })) })
  const recolor = (from, to) => setDoc(engine.recolorLayers(doc, doc.layers.map((l) => l.id), from, to))
  const ed = { deck: DECK, slide: { doc }, layers: doc.layers, setDoc, patchLayers, recolor, pickImage: () => {}, openTemplate: () => {} }
  return <div className="flex w-60 flex-col"><DeckSections ed={ed} engine={engine} /></div>
}
