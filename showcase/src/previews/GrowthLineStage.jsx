import { GrowthLineStage } from '@kolkrabbi/kol-component'

export const stage = 'lg'

const HEX_D = 'M50 0L93.3 25V75L50 100L6.7 75V25Z'

export const variants = ['orb', 'path', 'intro']

export default function GrowthLineStagePreview({ variant = 'orb' }) {
  if (variant === 'intro') return <div className="h-[28rem] w-full"><GrowthLineStage shape={HEX_D} intro seed={7} className="text-fg-48" /></div>
  if (variant === 'path') return <div className="h-[28rem] w-full"><GrowthLineStage shape={HEX_D} params={{ minGap: 8, maxGap: 32, contrast: 1.4, growth: 8 }} seed={7} className="text-fg-48" /></div>
  return <div className="h-[28rem] w-full"><GrowthLineStage seed={7} className="text-fg-48" /></div>
}

export function Card() {
  return (
    <div className="h-40 w-full">
      <GrowthLineStage pointer={false} wave={false} seed={7} className="text-fg-48" />
    </div>
  )
}
