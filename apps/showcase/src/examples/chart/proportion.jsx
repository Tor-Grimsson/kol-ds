import { ProportionBar } from '@kolkrabbi/kol-dashboards'

export const title = 'Proportion'
export const text = 'ProportionBar: a whole split into its shares in one bar. With no color the shares step down the ink, the largest first. With `joined` the parts touch and the ends are round. With variant="labelled" the bar is as tall as a control and holds each percent and label.'

export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <ProportionBar segments={[{ label: 'Desktop', value: 69 }, { label: 'Phone', value: 27 }, { label: 'Tablet', value: 4 }]} />
      <ProportionBar segments={[{ label: 'Safari', value: 48, color: 'var(--kol-palette-blue)' }, { label: 'Chrome', value: 40, color: 'var(--kol-palette-green)' }, { label: 'Firefox', value: 12, color: 'var(--kol-palette-orange)' }]} />
      <ProportionBar joined segments={[{ label: 'Won', value: 52, color: 'var(--kol-palette-green)' }, { label: 'Drawn', value: 6, color: 'var(--kol-palette-neutral)' }, { label: 'Lost', value: 42, color: 'var(--kol-palette-red)' }]} />
      <ProportionBar variant="labelled" label="Visits" count="377" segments={[{ label: 'Desktop', value: 69, ink: 'var(--kol-surface-primary)' }, { label: 'Phone', value: 27 }, { label: 'Tablet', value: 4 }]} />
    </div>
  )
}
