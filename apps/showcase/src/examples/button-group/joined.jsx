import { ButtonGroup } from '@kolkrabbi/kol-component'

export const title = 'Joined'
export const text = 'Icon buttons side by side, as one control. Each one is an action.'

export default function ButtonGroupJoined() {
  return (
    <ButtonGroup layout="joined" variant="icons" size="md" options={[
      { icon: 'plus', ariaLabel: 'Zoom in', onPress: () => {} },
      { icon: 'minus', ariaLabel: 'Zoom out', onPress: () => {} },
      { icon: 'expand', ariaLabel: 'Fit to screen', onPress: () => {} },
    ]} />
  )
}
