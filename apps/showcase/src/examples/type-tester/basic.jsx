import { TypeTester } from '@kolkrabbi/kol-component'

export const height = 384

const STYLES = [
  { label: 'Light', value: 300 },
  { label: 'Regular', value: 400 },
  { label: 'Medium', value: 500 },
  { label: 'Bold', value: 700 },
]

export default function TypeTesterBasic() {
  return (
    <TypeTester fontFamily="TG Rot" styles={STYLES} initialStyle="Medium" initialSize={48}
      text="Quiet harbours keep the old boats." lineClamp={2} />
  )
}
