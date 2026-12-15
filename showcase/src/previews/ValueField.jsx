import { ValueField } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export const sizes = ['md', 'sm', 'lg']

export default function ValueFieldPreview({ size = 'md' }) {
  return <ValueField size={size} icon="circle">Open</ValueField>
}

export function examples({ size = 'md' }) {
  return (
    <div className="flex items-center gap-3">
      <ValueField size={size}>Briefs</ValueField>
    </div>
  )
}
