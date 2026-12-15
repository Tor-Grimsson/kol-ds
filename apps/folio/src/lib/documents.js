import { documentLibrary } from '@kolkrabbi/kol-framework'
import { client } from './client.js'
import { glob } from './files.js'

const BUCKET = client().read('bucket')
const FILES = BUCKET.folders.flatMap((d) => d.files)

export const DOCUMENTS = documentLibrary(glob(/^data\/documents\/.+\.md$/), { base: 'documents', root: 'data/documents/', files: FILES })
export const FOUNDER = documentLibrary(glob(/^data\/founder\/.+\.md$/), { base: 'founder', root: 'data/founder/', files: FILES })
