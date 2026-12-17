import { Button } from '@kolkrabbi/kol-component'

export const title = 'Size'
export const text = 'The default is `xs`. 28 is for the actions at the top of a page.'

export default function ButtonSize() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="outline" size="xs">24</Button>
      <Button variant="outline" size="sm">28</Button>
      <Button variant="outline" size="md">32</Button>
      <Button variant="outline" size="lg">40</Button>
    </div>
  )
}
