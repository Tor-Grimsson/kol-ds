import { Button, SectionSplit } from '@kolkrabbi/kol-component'

export const frame = 800

export const variants = ['right', 'left', 'center', 'top', 'bottom', 'fill']
export const stage = 'full'

export default function SectionSplitPreview({ variant = 'right' }) {
  return (
    <SectionSplit
      align={variant === 'fill' ? 'right' : variant}
      fill={variant === 'fill'}
      height={variant === 'fill' ? 'full' : undefined}
      label="THE FLEET"
      headline={<>Built to hold <em>course</em></>}
      body="An editorial pull: label, display headline, and lede beside a cover-fit visual. Pass meta for a stats strip or actions for a button row — pick one."
      actions={
        <>
          <Button>Explore the fleet</Button>
          <Button variant="primary">Read the log</Button>
        </>
      }
      media={
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(160deg, var(--kol-fg-08) 0%, var(--kol-fg-32) 100%)' }}
        />
      }
      caption="FIG 01 — HARBOUR, REYKJAVÍK"
    />
  )
}
