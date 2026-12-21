/**
 * @kolkrabbi/kol-workshop — the KOL workshop / docs system.
 *
 * Aggregates everything the package now owns: the docs viewer, the tag
 * system, the exhibit-section scaffold, the example compositions, and the pure
 * React-free engine. The docs shell (ShellLayout, its Rails and
 * their contexts) is in @kolkrabbi/kol-shell. Duplicated chrome (ShellHeader, ShellDrawer, SearchInput,
 * ShellSearchOverlay, DocsToc) ships from @kolkrabbi/kol-framework +
 * @kolkrabbi/kol-component — consume it from there, not from here.
 */
export * from './docs/index.js'
export * from './tags/index.js'
export * from './exhibit/index.js'
export * from './search/index.js'
export * from './engine/index.js'
