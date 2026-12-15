import { PeriodNav } from '@kolkrabbi/kol-shell'

export default function PeriodNavPreview() {
  return <PeriodNav onPrev={() => {}} onNext={() => {}} onToday={() => {}} />
}

export function examples() {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <PeriodNav onPrev={() => {}} onNext={() => {}} onToday={() => {}} surface="glass-dark" />
      <PeriodNav onPrev={() => {}} onNext={() => {}} onToday={() => {}} surface="glass-light" />
    </div>
  )
}
