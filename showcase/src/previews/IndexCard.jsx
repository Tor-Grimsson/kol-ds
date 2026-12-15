import { IndexCard } from '@kolkrabbi/kol-framework'

export default function IndexCardPreview() {
  return (
    <div className="flex w-full max-w-[480px] flex-col gap-2">
      <IndexCard href="#logo" label="01" title="Logo system" meta="Marks, lockups and clear space" />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex w-full max-w-[480px] flex-col gap-2">
      <IndexCard href="#type" label="02" title="Typography" meta="The families and the ramp" />
      <IndexCard href="#color" label="03" title="Color" meta="Surfaces, inks and the accent" />
    </div>
  )
}
