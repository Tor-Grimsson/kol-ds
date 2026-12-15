import { PageHeader } from '@kolkrabbi/kol-component'

export const variants = ['sans', 'mono']
export const stage = 'full'

export default function PageHeaderPreview({ variant = 'sans' }) {
  return (
    <div className="flex w-full flex-col">
      <PageHeader size="sm" voice={variant} eyebrow="Library" title="Monitor" subtitle="433 files · 1.29 GB" />
    </div>
  )
}

export function examples({ variant = 'sans' }) {
  return (
    <div className="flex w-full flex-col">
      <PageHeader size="md" voice={variant} title="Use cases" subtitle="the default page masthead" />
    </div>
  )
}
