import { OverlayLetterTool } from '@kolkrabbi/kol-component'

export const variants = ['measure', 'lasso', 'pencil', 'knife']

/* What the letter editor's dock tools draw (kol-fxr's type lab, plan-2026-12-09-fxr-forks-home 3.14), inside the host's
   svg, with the origin placed by hand */
const MARKS = {
  measure: { kind: 'measure', a: { x: 60, y: 160 }, b: { x: 420, y: 170 }, hits: [{ x: 160, y: 163 }, { x: 220, y: 164 }], gaps: [{ x: 190, y: 163, label: 64.2 }], data: { width: '64.2', gaps: '64.2', u: '' } },
  lasso: { kind: 'lasso', points: [{ x: 80, y: 60 }, { x: 380, y: 80 }, { x: 360, y: 260 }, { x: 90, y: 240 }] },
  pencil: { kind: 'pencil', points: [{ x: 80, y: 220 }, { x: 160, y: 120 }, { x: 260, y: 180 }, { x: 380, y: 80 }] },
  knife: { kind: 'knife', a: { x: 80, y: 60 }, b: { x: 400, y: 260 } },
}
export default function OverlayLetterToolPreview({ variant = 'measure' }) {
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded border border-fg-16 bg-fg-04">
      <svg className="absolute inset-0 size-full">
        <OverlayLetterTool mark={MARKS[variant]} origin={{ x: 240, y: 40 }} />
      </svg>
    </div>
  )
}
