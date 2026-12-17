import { Button, ButtonGroup } from '@kolkrabbi/kol-component'

export const title = 'Grid'
export const text = 'Two columns of the same width.'

export default function ButtonGroupGrid() {
  return (
    <ButtonGroup layout="grid" className="max-w-xs">
      {['Copy', 'Paste', 'Duplicate', 'Delete'].map((t) => <Button key={t} size="md" variant="secondary" className="justify-center">{t}</Button>)}
    </ButtonGroup>
  )
}
