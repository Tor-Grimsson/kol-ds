import { CloseButton } from '@kolkrabbi/kol-component'

export const stage = 'hug'

/**
 * CloseButton — the one X that dismisses a thing. `variant="nav"` (bare glyph,
 * no box) at the row's rung. Every close in the system renders this, so there is
 * one to change rather than five to keep in step.
 *
 * `hover={false}` keeps the box and drops the wash; `frame={false}` is the glyph alone.
 */
export const sizes = ['sm', 'xs', 'md', 'lg']
/* the two bases ride the toolbar (2026-10-01) — they were stacked with lowercase dev notes beside
 * each (`states (Button)` · `no states (IconFrame)`) */
export const states = ['default', 'no hover', 'no frame', 'media']

export default function Preview({ size = 'sm', state = 'default' }) {
  /* media (2026-12-03): the round 44 close over full-screen media, on the scrim */
  if (state === 'media') return (
    <div className="flex size-40 items-start justify-end rounded-[var(--kol-radius-4)] bg-[linear-gradient(135deg,#ffcf33,#3366ff)] p-3">
      <CloseButton variant="media" label="Close preview" onClick={() => {}} />
    </div>
  )
  return <CloseButton size={size} hover={state !== 'no hover'} frame={state !== 'no frame'} onClick={() => {}} />
}
