import { Button, ButtonGroup } from '@kolkrabbi/kol-component'

export const title = 'Stack'
export const text = 'One button under the other, as wide as the column.'

export default function ButtonGroupStack() {
  return (
    <ButtonGroup layout="stack" className="max-w-xs">
      <Button size="md" variant="primary" className="justify-center">Sign in</Button>
      <Button size="md" variant="secondary" className="justify-center">Sign in with a link</Button>
    </ButtonGroup>
  )
}
