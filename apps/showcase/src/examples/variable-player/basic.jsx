import VariablePlayer from '@kolkrabbi/kol-component/molecules/VariablePlayer'

export const height = 480

export default function VariablePlayerBasic() {
  return <VariablePlayer fontFamily="TG Rot" text="Variable" min={100} max={900} italic />
}
