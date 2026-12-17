import { Button, ButtonGroup } from '@kolkrabbi/kol-component'

export const title = 'Wrap'
export const text = 'A row that breaks onto the next line when it runs out of room.'

const TAGS = ['Landscape', 'Portrait', 'Black and white', 'Night', 'Harbour', 'Winter', 'Film']

export default function ButtonGroupWrap() {
  return (
    <ButtonGroup layout="wrap" className="max-w-sm">
      {TAGS.map((t) => <Button key={t} size="md" variant="secondary">{t}</Button>)}
    </ButtonGroup>
  )
}
