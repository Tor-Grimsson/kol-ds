/* THE WRITER'S HOST (plan-2026-12-09-fxr-forks-home 2.2): what the app round the writer owns, set once before the writer
   draws, as the client is (client.js). The writer (Writer.jsx) is kol-folio's and the same in every app; folio's page
   (FolioWrite.jsx) and kol-fxr's Write screen are its two hosts. Every field but `router` and `library` is optional.
     router     { useLocation, useNavigate, useParams } — the writer's own addresses, /new and /edit/<collection>/<id>
     href(to)   an address as the host writes it in a link or a frame's src (a hash router's #…); unset, the address
     library    { shelves(), docs(), findDoc(collection, id), urlOf(file), useLibrary() } — useLibrary, a hook, returns
                anything that changes when a document is made, renamed or moved, so the lists follow
     place      { label, initial, create: { label, run: async () => id } } — the Document rail's Shelf row; with
                `create` its last row makes a new one (kol-fxr: New folder…)
     home       where Back to library and the last closed tab go (unset: '/')
     Frame      the page round the writer (folio's masthead frame); unset, the writer fills its box
     Head       the rows over the library rail's file header (folio's masthead), given { onKeys }
     RailLead   a part at the left of the Document rail's top (kol-fxr: its account chip)
     buckets    true: File › Save to Media and Save to Private (the client's `upload`)
     rails      the rails' width tokens, `--<rails>-left-w` and `--<rails>-right-w` (unset: kol-folio-rail)
     Menus      ({ menus, fileRows, anchor, open, onClose }) — the file name's menu and the host's own menus, drawn
                always; unset, the file name opens one Menu with the file's rows and the rest as submenus
     sKey       true: S, or ⌥S while writing, opens the shortcuts sheet (folio's masthead owns S, so it leaves this)
     versions   { Host: ({ fileId, onRestore }), open() } — File › Version history…
     useWritePage()  a hook: a new document's page settings ({ margins, paper, ink })
     useRich()  a hook: more props for the rich page (kol-fxr: its kept view and scroll)
     canConvert(file)  whether a saved file may change format (unset: only the ones written here)
   ponytail: one host per page, as the client; a second writer with another host needs a context. */
let host = null
export const setWriterHost = (h) => { host = h }
export const writerHost = () => host
