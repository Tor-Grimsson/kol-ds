import { TABLES } from '../../blocks/layouts/database.jsx'

export { BIG_CATCHES, adapter, groups } from '../../blocks/layouts/database.jsx'

export const tables = Object.entries(TABLES).map(([name, table]) => ({ name, schema: 'harbour', columns: table.columns.map(([column, type]) => ({ name: column, type })) }))
