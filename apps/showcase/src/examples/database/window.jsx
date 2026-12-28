import { Button } from '@kolkrabbi/kol-component'
import { DatabaseWindow, openDatabase } from '@kolkrabbi/kol-database'
import { BIG_CATCHES, adapter, groups } from './data.js'

export default function Example() {
  return (
    <>
      <Button size="md" variant="primary" onClick={() => openDatabase()}>Open the database</Button>
      <DatabaseWindow adapter={adapter} groups={groups} suggested={[{ title: 'Catch per boat', sql: BIG_CATCHES }]} storageKey="kol-showcase-database" />
    </>
  )
}
