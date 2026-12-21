import { ButtonGroup } from '@kolkrabbi/kol-component'

export const title = 'Icons'
export const text = '`variant="icons"` joins icon buttons in one bar. Each one is an action.'

export default function Example() {
  return (
    <ButtonGroup variant="icons" size="md" options={[
      { icon: 'plus', ariaLabel: 'Zoom in', onPress: () => {} },
      { icon: 'minus', ariaLabel: 'Zoom out', onPress: () => {} },
      { icon: 'expand', ariaLabel: 'Fit to screen', onPress: () => {} },
    ]} />
  )
}
