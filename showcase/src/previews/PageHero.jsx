import { PageHero } from '@kolkrabbi/kol-framework'

export const stage = 'full'

export default function PageHeroPreview() {
  return (
    <div className="w-full [&_.kol-page-hero]:min-h-0 [&_.kol-page-hero]:py-8">
      <PageHero
        backTo="/"
        backLabel="← BACK"
        label="Kolkrabbi Vinnustofa"
        title="Brand portal"
        lede="Everything the brand ships — guidelines, assets, components — in one place."
      />
    </div>
  )
}
