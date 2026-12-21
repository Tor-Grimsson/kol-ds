import { useState } from 'react'
import { Button, MenuDropdown, FieldGroup, FieldLegend, FieldSeparator, FieldSet, Input, LabeledControl, Textarea } from '@kolkrabbi/kol-component'

export const title = 'Form'
export const text = 'Fields in sets, two side by side, and the buttons that end it.'
export const height = 480

const COUNTRIES = [{ value: 'is', label: 'Iceland' }, { value: 'no', label: 'Norway' }, { value: 'dk', label: 'Denmark' }]

export default function Example() {
  const [form, setForm] = useState({ name: '', email: '', street: '', note: '' })
  const [country, setCountry] = useState('is')
  const field = (k) => ({ size: 'md', width: '100%', value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })
  return (
    <form className="w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Contact</FieldLegend>
          <div className="grid grid-cols-2 items-start gap-4">
            <LabeledControl size="md" label="Name">
              <Input {...field('name')} placeholder="Nora Jónsdóttir" />
            </LabeledControl>
            <LabeledControl size="md" label="Email" description="Only for the receipt.">
              <Input {...field('email')} type="email" placeholder="nora@studio.com" />
            </LabeledControl>
          </div>
        </FieldSet>
        <FieldSeparator />
        <FieldSet>
          <FieldLegend>Address</FieldLegend>
          <div className="grid grid-cols-2 gap-4">
            <LabeledControl size="md" label="Street">
              <Input {...field('street')} placeholder="Laugavegur 12" />
            </LabeledControl>
            <LabeledControl size="md" label="Country">
              <MenuDropdown size="md" className="w-full" options={COUNTRIES} value={country} onChange={setCountry} />
            </LabeledControl>
          </div>
          <LabeledControl size="md" label="Note">
            <Textarea size="md" rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Ring the bell twice." />
          </LabeledControl>
        </FieldSet>
        <div className="flex gap-2">
          <Button size="md" variant="outline">Cancel</Button>
          <Button type="submit" size="md" variant="inverse">Send</Button>
        </div>
      </FieldGroup>
    </form>
  )
}
