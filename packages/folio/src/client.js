/* fxr source: kol-fxr src/writer/client.js (plan-2026-12-06-folio-home W4): the same seam, its `page` field taken. */
/* THE DATA SEAM (plan-2026-11-05-folio 1.2) — everything Folio reads or writes goes through one client the app passes
   in (`<Folio client={…} />`); nothing in src/folio or src/lib fetches, globs or names a bucket.
     list()            → { [path]: source } every text file of the library (record: its data/ globs)
     list(bucket)      → Promise<[{ key, name, url }]> the images in a bucket (the editor's Image picker)
     read(name)        → an index by name: 'bucket' · 'originals' · 'vault-books' · 'duplicates' · 'timeline' · 'buckets' · 'signin'
     save({ file, source, page, title }) → Promise<{ file }> ; create({ name, ext, title, shelf, source, page }) ; convert({ file, ext, source, page }) → Promise
                       (`page`: the page's own settings, { margins, paper, ink }, which the editor sends since W4, as fxr's
                       writer does; a client that does not keep it reads it back as none)
     meta()            → his edits (overrides) · meta({ key, ...fields }) → Promise, writes one
     upload({ bucket, name, source, type }) → Promise<{ url }>
     assetUrl(key)     → the URL of an original by its bucket key
     check({ ext, source }) → Promise<{ problems }> (optional — the code editor's lint)
   ponytail: one client per page, set once by <Folio> before its routes load; a second client needs a context. */
let current = null
/* THE LIBRARY is the host's too (`<Folio library={…} />`): what its corpus is, as { BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf,
   findDoc, relatedOf, tagsOfBook, fmtDate }. Which texts make a book, on which shelf, is the host's knowledge, not Folio's. */
let lib = null
export const setLibrary = (l) => { lib = l }
export const library = () => lib
export const setClient = (c) => { current = c }
export const client = () => current
