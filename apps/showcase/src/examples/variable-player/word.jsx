import VariablePlayer from '@kolkrabbi/kol-component/molecules/VariablePlayer'

export const title = 'Your word, your range'
export const text = 'Set the word and how far the weight travels. Here it breathes between regular and bold.'
export const height = 480

export default function VariablePlayerWord() {
  return <VariablePlayer fontFamily="var(--kol-font-family-sans)" text="Breathe" min={400} max={700} />
}
