import { DatabaseScreen } from '@kolkrabbi/kol-database'
import { BIG_CATCHES, TABLES, adapter, groups } from '@kolkrabbi/kol-database/sample'

export { BIG_CATCHES, TABLES, adapter, groups }

export default function Database() {
  return (
    <div className="h-screen">
      <DatabaseScreen adapter={adapter} groups={groups} suggested={[{ title: 'Catch per boat', sql: BIG_CATCHES }]} storageKey="kol-showcase-database" />
    </div>
  )
}
