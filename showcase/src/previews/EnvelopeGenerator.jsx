import { EnvelopeGenerator } from '@kolkrabbi/kol-hardware'

export const stage = 'full'

export default function EnvelopeGeneratorPreview() {
  return <div className="h-[720px] w-full"><EnvelopeGenerator /></div>
}
