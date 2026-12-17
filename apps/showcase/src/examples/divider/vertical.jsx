import { Divider } from '@kolkrabbi/kol-component'

export const title = 'Vertical'
export const text = 'A vertical line is 16 high. Change it with `height`.'

export default function DividerVertical() {
  return (
    <div className="kol-ui-body flex items-center gap-4">
      <span>Blog</span>
      <Divider variant="vertical" opacity="24" />
      <span>Docs</span>
      <Divider variant="vertical" opacity="24" />
      <span>Source</span>
    </div>
  )
}
