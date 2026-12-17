import { Button, EmptyState } from '@kolkrabbi/kol-component'

export const height = 384

export default function EmptyStateBasic() {
  return (
    <EmptyState icon="folder-solid" title="No projects yet" description="Start one, or bring in a file you already have." footer={<Button variant="tab" size="md" href="#">How projects work</Button>}>
      <Button size="md" variant="primary">New project</Button>
      <Button size="md" variant="secondary">Import</Button>
    </EmptyState>
  )
}
