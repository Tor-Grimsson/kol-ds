/* FOLIO'S FEATURES (plan-2026-12-09-folio-tickets-and-leftovers W1): a place in the Rail under the library's places, and
   its routes under `base`. Each is `{ id, icon, label, path, element }`; `element` is a node or a component, drawn inside
   Folio's browser. The host's features are set once by <Folio> before its routes load, as the client is; Print is
   Folio's own and always last. */
import { lazy } from 'react'

const Print = lazy(() => import('./Print.jsx'))
const PRINT = { id: 'print', icon: 'file-text', label: 'Print', path: '/print', element: Print }

let list = []
let print = {}
export const setFeatures = (f) => { list = f }
export const features = () => [...list, PRINT]
/* the studio's details for Print: `{ studio, logoSvg, logoPngUrl, meta, templates }` (kol-print's PrintStudio props) */
export const setPrintConfig = (p) => { print = p ?? {} }
export const printConfig = () => print
