import { Collapsible } from '@kolkrabbi/kol-component'

const Row = ({ name, value }) => (
  <div className="flex items-center justify-between rounded-[var(--kol-radius-8)] bg-ui-field px-3 py-2">
    <span className="text-body">{name}</span><span>{value}</span>
  </div>
)

export default function CollapsibleBasic() {
  return (
    <Collapsible className="w-80" label="Export" note="PNG" summary={<Row name="Size" value="2x" />}>
      <div className="flex flex-col gap-2">
        <Row name="Background" value="None" />
        <Row name="Colour profile" value="sRGB" />
      </div>
    </Collapsible>
  )
}
