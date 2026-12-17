import { Button, ToastHost, toast } from '@kolkrabbi/kol-component'

export const height = 480

export default function ToastBasic() {
  return (
    <div className="flex h-96 w-full items-center justify-center self-stretch [contain:layout]">
      <Button size="md" variant="secondary" onClick={() => toast({ message: 'Moved to Posters', action: 'Undo' })}>Move file</Button>
      <ToastHost />
    </div>
  )
}
