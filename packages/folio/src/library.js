/* the host's library, by name (client.js): read once, as the routes load, after <Folio> has set it */
import { library } from './client.js'

export const { BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook, fmtDate } = library()
