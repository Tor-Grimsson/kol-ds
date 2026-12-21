import { Button, EmptyState } from '@kolkrabbi/kol-component'

export const height = 384

export default function Example() {
  return (
    <EmptyState icon="folder-solid" title="No projects yet" description="Start one, or bring in a file you already have." footer={<Button variant="text" size="md" href="#">How projects work</Button>}>
      <Button size="md" variant="inverse">New project</Button>
      <Button size="md" variant="primary">Import</Button>
    </EmptyState>
  )
}
