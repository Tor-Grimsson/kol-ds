import { ActionButton } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export const sizes = ['md', 'xs', 'sm', 'lg']

export default function ActionButtonPreview({ size = 'md' }) {
  return <ActionButton size={size} icon="download" confirmIcon="check" label="Download" confirmLabel="Downloaded" onAction={() => {}} />
}

export function examples({ size = 'md' }) {
  return <ActionButton size={size} icon="star" confirmIcon="check" label="Save" confirmLabel="Saved" onAction={() => {}} />
}
