import VariableLoader from '@kolkrabbi/kol-component/molecules/VariableLoader'

export const height = 480

const AXES = [
  { tag: 'wght', label: 'Weight', min: 100, max: 900, value: 500 },
  { tag: 'wdth', label: 'Width', min: 64, max: 172, value: 100 },
]

export default function VariableLoaderBasic() {
  return <VariableLoader src="/fonts/tg-typefaces/TGRotVF.woff2" name="TG Rot" axes={AXES} />
}
