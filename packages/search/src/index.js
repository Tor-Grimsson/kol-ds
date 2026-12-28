/**
 * @kolkrabbi/kol-search: the search engine. Plain ESM: no React, no DOM, no dependencies.
 * Engine tier (ARCHITECTURE §3). The UI (overlay, chips, results page) lives in the UI packages.
 */
export { createIndex, search, WEIGHTS } from './search.js'
export { parseQuery, compares, FIELD_ALIASES } from './query.js'
export { highlightRanges, norm, singular } from './text.js'
export { tagGraph, indexGraph } from './graph.js'
export { matchSearchItems } from './match.js'
export { createSearch, readAddress, writeAddress, dateFilter } from './model.js'
