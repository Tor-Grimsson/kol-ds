import { Divider } from '@kolkrabbi/kol-component'

export default function DividerBasic() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <p className="kol-ui-body">Account</p>
      <Divider />
      <p className="kol-ui-body">Billing</p>
    </div>
  )
}
