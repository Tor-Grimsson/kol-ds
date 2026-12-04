/**
 * Brand manifest schema — THE contract of the brand-kit tier.
 *
 * The template conforms to it, the scraper feeds it, stationery consumes it,
 * the styleguide renders it. Everything else is a view of this shape.
 *
 * EVERY field is optional — "fill or leave empty" is a requirement of the
 * tier. Renderers must degrade gracefully on missing fields (gaps, not
 * crashes). Validation therefore only checks the TYPES of fields that are
 * present; it never demands presence.
 *
 * @typedef {Object} BrandLocation
 * @property {string} [street]
 * @property {string} [postcode]
 * @property {string} [city]
 * @property {string} [country]
 * @property {string} [locShort]   e.g. "Reykjavík · IS"
 *
 * @typedef {Object} BrandMeta
 * @property {string} [name]        display name, e.g. "Kolkrabbi"
 * @property {string} [nameShort]   e.g. "KOL"
 * @property {string} [legalName]   registered entity name
 * @property {string} [tagline]
 * @property {string} [founded]     year as string, e.g. "2019"
 * @property {string} [founder]     public display name
 * @property {string} [role]        founder's role line
 * @property {BrandLocation} [location]
 * @property {string} [url]         canonical site, e.g. "https://kolkrabbi.io"
 * @property {string} [email]       public contact address
 * @property {string} [phone]       public contact number
 * @property {Object<string, string>} [socials]  platform → handle
 *
 * @typedef {Object} BrandColorAnchor
 * @property {string} [token]      semantic token, e.g. "--kol-accent-primary"
 * @property {string} [resolvesTo] ramp stop token it points at
 * @property {string} [value]      literal color, e.g. "#FFCF33"
 * @property {string} [use]        one-line usage note
 *
 * @typedef {Object} BrandRampStop
 * @property {number} [stop]       e.g. 300
 * @property {string} [value]      hex, e.g. "#FFCF33"
 * @property {string} [note]
 *
 * @typedef {Object} BrandRamp
 * @property {string} [id]         e.g. "yellow"
 * @property {string} [label]
 * @property {number} [anchor]     the anchor stop number
 * @property {string} [note]
 * @property {BrandRampStop[]} [stops]
 *
 * @typedef {Object} BrandTypeFamily
 * @property {string} [token]      e.g. "--kol-font-family-sans"
 * @property {string} [role]
 * @property {string} [cut]        e.g. "Special Gothic Narrow"
 * @property {(number|string)[]} [weights]
 *
 * @typedef {Object} BrandTypeCut   a font family @font-face declared for the brand
 * @property {string} [family]     e.g. "Special Gothic Compact"
 * @property {string} [weights]    display string, e.g. "100i / 400 / 500 / 700"
 * @property {string} [use]
 *
 * @typedef {Object} BrandTypeStyle
 * @property {string} [cls]        e.g. ".kol-sans-heading-01"
 * @property {string} [family]
 * @property {number} [weight]
 *
 * @typedef {Object} BrandIdentity  role → ramp-stop bindings — the rebrand surface.
 *   Each value is a ramp-stop shorthand ("yellow-300", "grey-500"), a full CSS
 *   custom-property token ("--kol-color-red-200"), or a literal ("#FFCF33").
 *   The emitter (emit-css.js) turns these into the BRAND ROLES + ACCENT REBIND
 *   sections. House default = the Kolkrabbi binding (see defaults.js).
 * @property {string} [primary]       dominant identity color
 * @property {string} [onPrimary]     ink on primary
 * @property {string} [primaryStrong] hover / active accent
 * @property {string} [secondary]     secondary identity color
 * @property {string} [onSecondary]   ink on secondary
 *
 * @typedef {Object} BrandLogo
 * @property {string} [id]         e.g. "wordmark"
 * @property {string} [name]
 * @property {string} [file]       package-relative path to the SVG asset
 * @property {string} [use]        when to use this mark
 * @property {number} [previewWidth]  px width of the mark in an asset table — a wordmark is not a logomark
 *
 * @typedef {string | { h: string } | { lead: string, text: string }} BrandBookBlock
 *   One block of book copy: a string is a paragraph, `{ h }` a sub-heading,
 *   `{ lead, text }` a paragraph opening on a bold lead ("TBD — palette.").
 *
 * @typedef {Object} BrandBookSection  copy for one section of the brand book.
 *   Every key overrides the renderer's default for that section.
 * @property {string} [label]      eyebrow, e.g. "01 — about"
 * @property {string} [title]
 * @property {string} [lede]       the standfirst under the title
 * @property {BrandBookBlock[]} [blocks]  prose before the section's specimen
 * @property {BrandBookBlock[]} [after]   prose after it
 * @property {string[]} [marks]    logo ids the section shows (logo, lockups)
 *
 * @typedef {Object<string, BrandBookSection>} BrandBook
 *   Keyed by section: hero · overview · about · tone · look · logo · lockups ·
 *   color · typography, and on the assets page assetsOverview · logos ·
 *   branded · stationery · social · profile. A copy-only section (about, tone,
 *   look) with no copy is not rendered.
 *
 * @typedef {Object} BrandSocialTemplate
 * @property {string} [caption]    e.g. "Post · 1:1 square"
 * @property {string} [ratio]      CSS aspect-ratio, e.g. "4 / 5"
 * @property {string} [src]        image URL
 *
 * @typedef {Object} BrandAvatar
 * @property {string} [bg]         avatar ground
 * @property {'dark'|'light'} [polarity]  ink on it
 *
 * @typedef {Object} BrandPressItem
 * @property {string} [date]       ISO-ish date or year
 * @property {string} [title]
 * @property {string} [outlet]
 * @property {string} [url]
 * @property {string} [note]
 *
 * @typedef {Object} BrandTimelineItem
 * @property {string} [date]
 * @property {string} [title]
 * @property {string} [note]
 *
 * @typedef {Object} BrandPresence   scraper-fed observed footprint (vs. meta = declared identity)
 * @property {string} [site]
 * @property {string[]} [pages]
 * @property {Object<string, string>} [profiles]  platform → url
 * @property {string[]} [feeds]
 *
 * @typedef {Object} BrandManifest
 * @property {BrandMeta} [meta]
 * @property {BrandIdentity} [identity]  role → ramp bindings (the rebrand surface; emitter input)
 * @property {{ anchors?: BrandColorAnchor[] }} [colors]  legacy declared-anchor doc surface — superseded by `identity` for emission
 * @property {BrandRamp[]} [ramps]
 * @property {{ families?: BrandTypeFamily[], cuts?: BrandTypeCut[], scale?: BrandTypeStyle[], note?: string }} [type]
 *   `note` — why the families are what they are; the brand book prints it under the family specimens
 * @property {BrandLogo[]} [logos]
 * @property {{ rule?: string }} [clearspace]
 * @property {{ assets?: Array<{ id?: string, name?: string, file?: string }>, marks?: Object<string, string> }} [stationery]
 *   `marks` — which logo id each stationery mock carries: card · envelope · letter · signature · avatar
 * @property {{ templates?: BrandSocialTemplate[], mark?: string, avatars?: BrandAvatar[] }} [social]
 * @property {BrandBook} [book]  the brand book's copy, section by section
 * @property {BrandPresence} [presence]
 * @property {BrandPressItem[]} [press]
 * @property {BrandTimelineItem[]} [timeline]
 */

/** Type anchor — returns the manifest unchanged; exists so instances get the
 *  BrandManifest JSDoc type and editors autocomplete the fields.
 *  @param {BrandManifest} manifest
 *  @returns {BrandManifest} */
export const defineBrand = (manifest) => manifest

/* validateBrand — shape check for the fields that ARE present. Returns
 * { ok, problems }; never fails on absence (every field is optional). */
const isStr = (v) => typeof v === 'string'
const isArr = Array.isArray
const isObj = (v) => v != null && typeof v === 'object' && !isArr(v)

export function validateBrand(m) {
  const problems = []
  const check = (cond, msg) => { if (!cond) problems.push(msg) }

  if (!isObj(m)) return { ok: false, problems: ['manifest is not an object'] }

  if (m.meta !== undefined) check(isObj(m.meta), 'meta must be an object')
  if (m.meta?.socials !== undefined) check(isObj(m.meta.socials), 'meta.socials must be an object map')
  if (m.identity !== undefined) check(isObj(m.identity), 'identity must be an object of role → ramp-stop bindings')
  if (m.colors !== undefined) check(isObj(m.colors), 'colors must be an object')
  if (m.colors?.anchors !== undefined) check(isArr(m.colors.anchors), 'colors.anchors must be an array')
  if (m.ramps !== undefined) {
    check(isArr(m.ramps), 'ramps must be an array')
    for (const r of isArr(m.ramps) ? m.ramps : []) {
      if (r.stops !== undefined) check(isArr(r.stops), `ramp ${r.id ?? '?'}: stops must be an array`)
      for (const s of isArr(r.stops) ? r.stops : []) {
        if (s.value !== undefined) check(isStr(s.value), `ramp ${r.id ?? '?'} stop ${s.stop}: value must be a string`)
      }
    }
  }
  if (m.type !== undefined) check(isObj(m.type), 'type must be an object')
  if (m.type?.families !== undefined) check(isArr(m.type.families), 'type.families must be an array')
  if (m.type?.cuts !== undefined) check(isArr(m.type.cuts), 'type.cuts must be an array')
  if (m.type?.scale !== undefined) check(isArr(m.type.scale), 'type.scale must be an array')
  if (m.logos !== undefined) check(isArr(m.logos), 'logos must be an array')
  if (m.clearspace !== undefined) check(isObj(m.clearspace), 'clearspace must be an object')
  if (m.stationery !== undefined) check(isObj(m.stationery), 'stationery must be an object')
  if (m.stationery?.marks !== undefined) check(isObj(m.stationery.marks), 'stationery.marks must be an object of mock → logo id')
  if (m.social !== undefined) check(isObj(m.social), 'social must be an object')
  if (m.social?.templates !== undefined) check(isArr(m.social.templates), 'social.templates must be an array')
  if (m.social?.avatars !== undefined) check(isArr(m.social.avatars), 'social.avatars must be an array')
  if (m.book !== undefined) {
    check(isObj(m.book), 'book must be an object of section → copy')
    for (const [key, s] of Object.entries(isObj(m.book) ? m.book : {})) {
      check(isObj(s), `book.${key} must be an object`)
      if (s?.blocks !== undefined) check(isArr(s.blocks), `book.${key}.blocks must be an array`)
      if (s?.after !== undefined) check(isArr(s.after), `book.${key}.after must be an array`)
      if (s?.marks !== undefined) check(isArr(s.marks), `book.${key}.marks must be an array`)
    }
  }
  if (m.presence !== undefined) check(isObj(m.presence), 'presence must be an object')
  if (m.press !== undefined) check(isArr(m.press), 'press must be an array')
  if (m.timeline !== undefined) check(isArr(m.timeline), 'timeline must be an array')

  return { ok: problems.length === 0, problems }
}
