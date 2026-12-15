import { Link } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export default function LinkPreview() {
  return (
    <span className="flex items-center gap-3">
      <span className="kol-ui-help text-oq-80">File moved</span>
      <Link onClick={() => {}}>Show in folder</Link>
    </span>
  )
}
