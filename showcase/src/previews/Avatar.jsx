import { Avatar } from '@kolkrabbi/kol-component'

export const sizes = ['md', '24', 'sm', 'lg', 'xl']

export default function AvatarPreview({ size = 'md' }) {
  return <Avatar initial="A" size={size} />
}

export function examples({ size = 'md' }) {
  return (
    <>
      <Avatar initial="TG" size={size} />
      <Avatar initial="ZO" size={size} />
      <Avatar initial="K" size={size} ring />
      <Avatar initial="R" size={size} onRemove={() => {}} />
    </>
  )
}
