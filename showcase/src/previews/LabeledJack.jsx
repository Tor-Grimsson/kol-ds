import { LabeledJack, JackSocket } from '@kolkrabbi/kol-hardware'

const WiredJack = (props) => <JackSocket {...props} active />

export const stage = 'md'
const ROW = { display: 'flex', alignItems: 'center', gap: 16 }

export default function LabeledJackPreview() {
  return (
    <div style={ROW}>
      <LabeledJack type="in" label="in" labelPosition="top" color="#4ade80" />
    </div>
  )
}

export function examples() {
  return (
    <div style={ROW}>
      <LabeledJack type="out" label="out" />
      <LabeledJack type="in" label="cv" labelPosition="left" color="#497DA2" />
      <LabeledJack type="out" label="out" labelPosition="right" />
      <LabeledJack type="out" icon="play-solid" />
      <LabeledJack type="in" label="off" dim color="#4ade80" />
      <LabeledJack type="out" label="wired" jackComponent={WiredJack} />
    </div>
  )
}
