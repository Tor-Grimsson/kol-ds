import { Button, Item } from '@kolkrabbi/kol-component'

export default function ItemBasic() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Item filled title="Backups" description="Your files are copied every night." actions={<Button size="md" variant="outline">Open</Button>} />
      <Item filled size="sm" icon="badge-check" title="Your email is confirmed.">
        We sent the link to nora@example.com and it was opened on 12 March. Change the address in Settings.
      </Item>
    </div>
  )
}
