import { Button, Tooltip } from '@kolkrabbi/kol-component'

export default function TooltipBasic() {
  return (
    <Tooltip label="Copy a link to this page">
      <Button size="md" variant="secondary" iconLeft="link">Share</Button>
    </Tooltip>
  )
}
