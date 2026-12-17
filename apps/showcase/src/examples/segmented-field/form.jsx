import { useState } from 'react'
import { Button, Field, FieldDescription, FieldLabel, SegmentedField } from '@kolkrabbi/kol-component'

export const title = 'Form'
export const text = 'In a sign-in, under a label, with the button that sends it.'
export const height = 384

export default function SegmentedFieldForm() {
  const [code, setCode] = useState('')
  return (
    <form className="flex w-full max-w-xs flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-col gap-1">
        <h3 className="kol-ui-title m-0 text-emphasis">Check your email</h3>
        <p className="kol-field-description m-0">We sent a code to nora@studio.com. It works for ten minutes.</p>
      </div>
      <Field>
        <FieldLabel>Code</FieldLabel>
        <SegmentedField digits groups={[3, 3]} value={code} onChange={setCode} size="lg" aria-label="Code" />
        <FieldDescription>Did not get it? Look in your spam folder.</FieldDescription>
      </Field>
      <div className="flex gap-2">
        <Button type="submit" size="md" variant="primary" disabled={code.length < 6}>Sign in</Button>
        <Button size="md" variant="ghost" iconLeft="refresh">Send a new code</Button>
      </div>
    </form>
  )
}
