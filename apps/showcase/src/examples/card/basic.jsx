import { Button, Card } from '@kolkrabbi/kol-component'

export const height = 384

export default function CardBasic() {
  return (
    <Card
      className="w-full max-w-sm"
      title="Print order"
      description="Two prints, sent in a hard tube."
      action={<Button size="md" variant="ghost" animateIcon iconLeftHover="edit">Edit</Button>}
      footer={<><Button size="md" variant="primary">Pay now</Button><Button size="md" variant="outline">Save for later</Button></>}
    >
      Harbour at dawn, 40 by 50, on cotton rag. The second copy is a gift and comes without a price on it.
    </Card>
  )
}
