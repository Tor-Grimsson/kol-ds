import { LabeledJack } from '@kolkrabbi/kol-hardware'

export const title = 'Labeled'
export const text = 'LabeledJack puts the label on any side, or a dim icon in its place.'

export default function JackSocketLabeled() {
  return (
    <div className="flex items-center gap-8 rounded-(--kol-radius-8) bg-ui-field p-6">
      <LabeledJack type="in" label="In" labelPosition="top" />
      <LabeledJack type="out" label="Out" labelPosition="bottom" />
      <LabeledJack type="in" label="CV" labelPosition="left" />
      <LabeledJack type="out" label="Sync" labelPosition="right" active />
      <LabeledJack type="in" size="sm" label="Off" dim />
    </div>
  )
}
