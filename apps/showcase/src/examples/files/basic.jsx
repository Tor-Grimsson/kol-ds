import { Files } from '@kolkrabbi/kol-component'
import { OBJECTS } from './data.js'

export const height = 480

export default function Example({ view = 'rows' }) {
  return <Files size="md" objects={OBJECTS} view={view} className="w-full" />
}
