import { Field, FieldLabel, Input } from '@kolkrabbi/kol-component'

export const title = 'In a rail'
export const text = 'In a tool\'s rail the field keeps its default `xs`, beside a small label.'

export default function InputRail() {
  return (
    <div className="flex w-60 flex-col gap-2">
      <Field orientation="horizontal" className="gap-2">
        <FieldLabel className="kol-labeled-control-label w-12 shrink-0">Font</FieldLabel>
        <Input width="100%" defaultValue="Inter" />
      </Field>
      <Field orientation="horizontal" className="gap-2">
        <FieldLabel className="kol-labeled-control-label w-12 shrink-0">Size</FieldLabel>
        <Input width="100%" defaultValue="14" />
      </Field>
    </div>
  )
}
