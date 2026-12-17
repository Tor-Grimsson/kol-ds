import { EmptyState } from '@kolkrabbi/kol-component'

export const title = 'Text only'
export const text = 'In a rail or a small list, the title and a line are enough.'

export default function EmptyStateText() {
  return <EmptyState className="py-4" title="Nothing selected" description="Pick a layer to see its settings." />
}
