import { FileIcon } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function FileIconPreview() {
  return <FileIcon ext="wav" glyph="music-note" />
}

export function examples() {
  return (
    <div className="grid grid-cols-4 gap-6 w-full max-w-lg items-end">
      <FileIcon ext="json" glyph="code" />
      <FileIcon ext="md" />
      <FileIcon />
    </div>
  )
}
