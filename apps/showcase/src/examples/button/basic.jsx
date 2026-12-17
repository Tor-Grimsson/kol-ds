import { Button } from '@kolkrabbi/kol-component'

export default function ButtonBasic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button size="md" variant="outline">Button</Button>
      <Button size="md" variant="outline" iconOnly="arrow-up" aria-label="Send" />
    </div>
  )
}
