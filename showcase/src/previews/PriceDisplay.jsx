import { PriceDisplay } from '@kolkrabbi/kol-store'

export const stage = 'md'

export default function PriceDisplayPreview() {
  return (
    <div className="flex w-full max-w-md flex-col gap-8">
      <PriceDisplay
        amount={220}
        currency="EUR"
        secondary={`(${new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'ISK', maximumFractionDigits: 0 }).format(33000)})`}
      />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex w-full max-w-md flex-col gap-8">
      <PriceDisplay amount={220} currency="EUR" secondary="(€180 + €40 shipping)" />

      <PriceDisplay amount={33000} currency="ISK" locale="is-IS" />
    </div>
  )
}
