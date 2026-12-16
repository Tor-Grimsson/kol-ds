import { Button } from '@kolkrabbi/kol-component'
import { BrowserTopBar } from '@kolkrabbi/kol-shell'

export const frame = 200

export default function BrowserTopBarPreview() {
  return (
    <div className="w-full">
      <BrowserTopBar crumbs={['Folders', 'Poster draft']} nav={{ back: () => {} }} actions={<Button size="sm">Share</Button>} />
    </div>
  )
}
