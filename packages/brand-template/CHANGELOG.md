# @kolkrabbi/kol-brand-template

> **Gap:** 0.1.0 → 0.2.0 shipped without entries (that history lives in the repo's
> session logs). Resumed 2026-08-14 — from here every publish adds an entry, and
> breaking or global-surface changes (token renames, default flips, new bare-element
> rules) are flagged **BREAKING**.

## 0.5.1 — 2026-12-03

- **The house type is TG Rot, Inter and JetBrains Mono** (was Special Gothic for one release, 0.5.0): the cut names and the declared faces in `defaults.js` name TG Rot. Pairs with kol-theme 0.251.0.

## 0.5.0 — 2026-12-03

- **The house type is Special Gothic + Inter + JetBrains Mono** (kol-theme 0.250.0): `HOUSE_TYPE.families` names Inter for the sans and Special Gothic Narrow and Compact for the two heading cuts; `HOUSE_TYPE.cuts` lists the faces kol-theme declares (Inter, Special Gothic and its three pinned widths, JetBrains Mono) in place of the eight Right Grotesk cuts. A client that inherits the house type renders the new names.

## 0.4.0 — 2026-10-27

- **The brand guide outline** (BrandGuideOutlineTwoVersions, kol-hq 2026-10-27): `GUIDE_SECTIONS`, the chapter list of kol-branding's `/template/general`, and `GUIDE_TEMPLATE`, its copy on a blank manifest — `[client-name]` for the name, `[input]` for every value. Also at `./guide`. kol-styleguide 0.8.0's `BrandGuide` renders it; a client fills it with its own `book` under the same keys.

## 0.3.0

### Minor Changes

- The manifest carries a brand BOOK (brand as a tool, 2026-09-27 — kol-styleguide's `Brand` renders it). New optional fields, all validated for type only: `book` (copy per section — `label` · `title` · `lede` · `blocks` · `after` · `marks`; a block is a paragraph string, `{ h }` or `{ lead, text }`), `social` (`templates` · `mark` · `avatars`), `stationery.marks` (which logo each mock carries), `logos[].previewWidth`, `type.note`, `meta.phone`, `meta.location.street` / `postcode`. Nothing existing changed.

## 0.2.0

### Minor Changes

- Consolidate the brand-manifest standard into the template. **House defaults** (`./defaults.js`): the fixed grey ramp (`#FCFBFB…#131316`, verbatim across clients), seven hue ramps (`yellow red blue orange teal` + **new** `green` / `purple`), cream, and the Right Grotesk + JetBrains Mono type pair — baked so a client declares only deltas via `withHouseDefaults` (ramps union by id, type/identity override). **CSS generator** (`./emit-css.js`): `emitBrandColorCss(manifest)` projects one manifest object into the 4-section `kol-brand-color.css` skeleton (palette primitives → brand roles → accent rebind → Tailwind `@theme`), on the DS-canonical `--kol-color-*` primitive convention. Schema gains the `identity` role-binding field + `type.cuts`; the placeholder now inherits the house baseline and overrides only its identity. README documents the schema, the fill-per-client flow, and the migration path for the four ad-hoc clients (documentation only — not executed).

## 0.1.0

### Minor Changes

- c750436: New package: the **brand manifest schema** (JSDoc-typed, every field optional, `defineBrand` + `validateBrand`) plus a placeholder reference implementation — the blank slate copied for each new client brand and the dev fixture for generic styleguide renderers. Also ships the **scrape adapter** (`draftFromScrape`, `./adapter` export): maps a `@kolkrabbi/kol-scrape` v1 record onto a partial manifest (meta hints + presence); press/timeline stay judgment work (the kol-press-research skill). First piece of the brand-kit tier; the schema is the contract the scraper feeds, stationery consumes, and the styleguide renders.
