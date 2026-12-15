import * as business from './business.js'
import * as assets from './assets.js'
import { VOYAGER_BRAND, VOYAGER_LOGO_SOURCES } from './brand.js'

export { VOYAGER_BRAND, VOYAGER_LOGO_SOURCES }
export * from './business.js'
export * from './assets.js'

export const VOYAGER = { brand: VOYAGER_BRAND, logoSources: VOYAGER_LOGO_SOURCES, business, assets }
