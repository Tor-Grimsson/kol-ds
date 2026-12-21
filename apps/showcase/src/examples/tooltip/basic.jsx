import { Button, Tooltip } from '@kolkrabbi/kol-component'

export default function Example() {
  return (
    <Tooltip label="Copy a link to this page">
      <Button size="md" variant="primary" iconLeft="link">Share</Button>
    </Tooltip>
  )
}
