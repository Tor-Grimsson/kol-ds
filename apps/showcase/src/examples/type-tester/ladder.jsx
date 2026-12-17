import { TypeTester } from '@kolkrabbi/kol-component'

export const title = 'Sizes'
export const text = 'Draw one per size to test a family down its scale. Each keeps its own settings.'
export const height = 480

const STYLES = [{ label: 'Regular', value: 400 }, { label: 'Bold', value: 700 }]

export default function TypeTesterLadder() {
  return (
    <div className="flex w-full flex-col gap-3">
      {[64, 32, 16].map((size) => (
        <TypeTester key={size} fontFamily="TG Rot" styles={STYLES} initialSize={size}
          text="Sphinx of black quartz, judge my vow." />
      ))}
    </div>
  )
}
