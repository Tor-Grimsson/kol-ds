import { DocumentationReader } from '@kolkrabbi/kol-workshop'
import { HOMES, HOME_MODULES } from '../lib/HomeDoc.jsx'

export const stage = 'full'

export default function DocumentationReaderPreview() {
  return (
    <DocumentationReader
      inventory={HOMES}
      modules={HOME_MODULES}
      docId="lookup"
      showFrontmatter
      rail={false}
      docHref={(id) => `/documentation/${id}`}
      routes={{ docsIndex: '/docs', components: '/components', docFilePath: (d) => `showcase/src/homes/${d}.md` }}
    />
  )
}
