import { AboutButton } from '@kolkrabbi/kol-component'

export const title = 'AboutButton'
export const text = 'A button that opens a short text on a card under it. `still` adds that word to the first line.'

export default function Example() {
  return <AboutButton about={{ kind: 'Simulation', engine: 'Canvas', dimension: '2D', still: true, basis: 'Streamlines bend round three obstacles and close behind them.' }} />
}
