import { Input, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'In a rail'
export const text = 'In a tool\'s rail the field keeps its default `xs`, beside a small label.'

export default function Example() {
  return (
    <div className="flex w-60 flex-col gap-2">
      <LabeledControl horizontal label="Font" htmlFor="rail-font">
        <Input id="rail-font" width="100%" defaultValue="Inter" />
      </LabeledControl>
      <LabeledControl horizontal label="Size" htmlFor="rail-size">
        <Input id="rail-size" width="100%" defaultValue="14" />
      </LabeledControl>
    </div>
  )
}
