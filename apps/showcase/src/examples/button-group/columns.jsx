import { Button, ButtonGroup } from '@kolkrabbi/kol-component'

export const title = 'Columns'
export const text = 'Two columns of the same width.'

export default function Example() {
  return (
    <ButtonGroup columns={2} className="max-w-xs">
      {['Copy', 'Paste', 'Duplicate', 'Delete'].map((t) => <Button key={t} size="md" variant="primary" className="justify-center">{t}</Button>)}
    </ButtonGroup>
  )
}
