import { Alert, Button, Item, Output } from '@kolkrabbi/kol-component'

export const title = 'A page, shrunk'
export const text = '`pageWidth` lays the content out at that width and shrinks it to the box.'

export default function Example() {
  return (
    <Output className="w-80" pageWidth={720} aspect="16 / 9" line caption="Settings" size="720 wide">
      <div className="flex flex-col gap-6 p-10" inert>
        <Alert title="Your files are copied every night" />
        <Item filled title="Backups" description="The last one finished at 02:14." actions={<Button size="md" variant="outline">Open</Button>} />
        <Item filled title="Storage" description="12 of 50 GB used." actions={<Button size="md" variant="outline">Open</Button>} />
      </div>
    </Output>
  )
}
