import { Text } from '@kolkrabbi/kol-component'

export default function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Text as="h3" variant="title" ink="emphasis">Your storage</Text>
      <Text as="p" variant="body" ink="strong">You have used 12 of 50 GB.</Text>
      <Text as="p" variant="help" ink="meta">Counted a minute ago.</Text>
    </div>
  )
}
