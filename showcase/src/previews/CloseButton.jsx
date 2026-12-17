import { CloseButton } from '@kolkrabbi/kol-component'

export const stage = 'hug'

/**
 * CloseButton — the one X that dismisses a thing. `variant="nav"` (bare glyph,
 * no box) at the row's step. Every close in the system renders this, so there is
 * one to change rather than five to keep in step.
 *
 * `hover={false}` keeps the box and drops the wash; `frame={false}` is the glyph alone.
 */
export const sizes = ['sm', 'xs', 'md', 'lg']
export const states = ['default', 'no hover', 'no frame', 'media']

export default function Preview({ size = 'xs', state = 'default' }) {
  if (state === 'media') return (
    <div className="flex size-40 items-start justify-end rounded-[var(--kol-radius-4)] bg-[linear-gradient(135deg,#ffcf33,#3366ff)] p-3">
      <CloseButton variant="media" label="Close preview" onClick={() => {}} />
    </div>
  )
  return <CloseButton size={size} hover={state !== 'no hover'} frame={state !== 'no frame'} onClick={() => {}} />
}
