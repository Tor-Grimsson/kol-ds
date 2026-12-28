import { Badge, Button, CardSection, Text } from '@kolkrabbi/kol-component'

export default function Example() {
  return (
    <CardSection title="Your files" action={<Badge size="sm">12</Badge>} className="w-full max-w-sm">
      <Text as="p" variant="body" ink="body">Three were changed today.</Text>
      <Button variant="ghost" size="xs" iconRight="chevron-right" className="self-start">View all files</Button>
    </CardSection>
  )
}
