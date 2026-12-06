/* VOYAGER — the fake client, as much of it as the staying apps render (carried from voyager-fixture 2026-12-05, when the
 * brand apps left for kol-branding): the files (`assets.js`: marks, mood, stationery, deck), the manifest in kol-brand's
 * shape (`brand.js`) and the business data (`business.js`). `VOYAGER` is all of it at once. */
import * as business from './business.js'
import * as assets from './assets.js'
import { VOYAGER_BRAND, VOYAGER_LOGO_SOURCES } from './brand.js'

export { VOYAGER_BRAND, VOYAGER_LOGO_SOURCES }
export * from './business.js'
export * from './assets.js'

export const VOYAGER = { brand: VOYAGER_BRAND, logoSources: VOYAGER_LOGO_SOURCES, business, assets }
