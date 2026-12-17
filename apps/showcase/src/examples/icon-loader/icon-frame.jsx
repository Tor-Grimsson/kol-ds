import { IconFrame } from '@kolkrabbi/kol-component'

export const title = 'IconFrame'
export const text = 'An icon in a square of plain color, without hover or press, to mark what something is, like the kind of a file in a list. Folders take the solid icon. For an icon you press, use a Button with `iconOnly`.'

export default function IconLoaderIconFrame() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <IconFrame name="folder-solid" color="blue" size="md" />
      <IconFrame name="star-solid" color="yellow" size="md" />
      <IconFrame name="heart" color="red" size="md" />
      <IconFrame name="music-note" color="green" size="md" />
      <IconFrame name="bell" color="orange" size="md" />
      <IconFrame name="grid" color="teal" size="md" />
      <IconFrame name="lock" color="neutral" size="md" />
    </div>
  )
}
