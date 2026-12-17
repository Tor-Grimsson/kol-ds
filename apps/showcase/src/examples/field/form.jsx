import { useState } from 'react'
import { Button, Dropdown, Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet, Input, Textarea } from '@kolkrabbi/kol-component'

export const title = 'Form'
export const text = 'Fields in sets, two side by side, and the buttons that end it.'
export const height = 480

const COUNTRIES = [{ value: 'is', label: 'Iceland' }, { value: 'no', label: 'Norway' }, { value: 'dk', label: 'Denmark' }]

export default function FieldForm() {
  const [form, setForm] = useState({ name: '', email: '', street: '', note: '' })
  const [country, setCountry] = useState('is')
  const field = (k) => ({ size: 'md', width: '100%', value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })
  return (
    <form className="w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Contact</FieldLegend>
          <div className="grid grid-cols-2 items-start gap-4">
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input {...field('name')} placeholder="Nora Jónsdóttir" />
            </Field>
            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input {...field('email')} type="email" placeholder="nora@studio.com" />
              <FieldDescription>Only for the receipt.</FieldDescription>
            </Field>
          </div>
        </FieldSet>
        <FieldSeparator />
        <FieldSet>
          <FieldLegend>Address</FieldLegend>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel>Street</FieldLabel>
              <Input {...field('street')} placeholder="Laugavegur 12" />
            </Field>
            <Field>
              <FieldLabel>Country</FieldLabel>
              <Dropdown size="md" className="w-full" options={COUNTRIES} value={country} onChange={setCountry} />
            </Field>
          </div>
          <Field>
            <FieldLabel>Note</FieldLabel>
            <Textarea size="md" rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Ring the bell twice." />
          </Field>
        </FieldSet>
        <div className="flex gap-2">
          <Button size="md" variant="outline">Cancel</Button>
          <Button type="submit" size="md" variant="primary">Send</Button>
        </div>
      </FieldGroup>
    </form>
  )
}
