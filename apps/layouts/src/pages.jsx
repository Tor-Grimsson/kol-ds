import { SiteHero, PageHero, PageSection, CategoryPage, MarkdownPage } from '@kolkrabbi/kol-framework'
import { ContentCard, ContentCollection } from '@kolkrabbi/kol-component'
import { DocumentationReader } from '@kolkrabbi/kol-workshop'
import { buildInventory } from '@kolkrabbi/kol-markdown'
import { VOYAGER } from 'layouts-fixture'
import BRIEF from 'layouts-fixture/documents/field-manual-brief.md?raw'
import ChessApparatus from '../../../showcase/src/sets/chess-apparatus.jsx'
import { FRAMES, siteTree } from './nav.js'

const previews = import.meta.glob('../../../showcase/src/previews/{SectionText,DocumentIndex,Notes,MediaLibrary,TimeSet,HubHome,HubSettings,HubDev,StudioCreate,StudioDetail,SettingsScaffold,EditorShell,MetricsDashboard,SearchPage,ExhibitOverview,ExhibitPage,StackHero,ArticleHeader,StickyNavCard,ContentCollection,FeaturedCarousel,FeatureSplit,NewsletterBand,CtaGlobal,ProductDetailLayout,PrintsGrid}.jsx')
const previewOf = (name) => previews[`../../../showcase/src/previews/${name}.jsx`]

const { brand, logoSources, business, assets } = VOYAGER
const INFO = business.BRAND_INFO
const Mark = ({ id = 'logomark' }) => <span className="inline-flex size-full items-center justify-center text-emphasis [&_svg]:max-h-full [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:w-auto" dangerouslySetInnerHTML={{ __html: logoSources[id] ?? '' }} />
const DOCS = buildInventory({ './field-manual-brief.md': BRIEF })
const SITE = FRAMES.find((f) => f.id === 'site')
const ROUTES = [
  ['Vatnajökull Traverse', 'Glacier', 'Six days across the ice cap, hut to hut, with a rope team of five.'],
  ['Westfjords Coast', 'Small boat', 'Fjord to fjord by small boat, landing where the road does not reach.'],
  ['Faroe Ridge Walk', 'Ridge', 'The islands’ spine in four days, with the sea on both sides.'],
]

const DIRECT = {
  SiteHero: () => <SiteHero image={{ src: assets.MOOD[0]?.url }} mark={<Mark />} title={brand.meta.name} tagline={INFO.labels?.manifesto} />,
  PageHero: () => <PageHero label={INFO.legal.entity} title="Field Manual 2027" lede="Routes, drills and kit lists in three parts, each keyed to a colour a guide can find in a storm." mark={<span className="block size-24"><Mark /></span>} />,
  PageSection: () => (
    <PageSection label="02 — Routes" title="This season’s routes" body="Three of the twelve routes the manual covers, each with its terrain and how long it runs.">
      <ContentCollection min="260px">
        {ROUTES.map(([title, eyebrow, body], i) => <ContentCard key={title} variant="article" ratio="16 / 9" media={<img src={assets.MOOD[(i + 1) % assets.MOOD.length]?.url} alt="" className="size-full object-cover" />} eyebrow={eyebrow} title={title} body={body} />)}
      </ContentCollection>
    </PageSection>
  ),
  CategoryPage: () => <CategoryPage navTree={siteTree(SITE)} id="documents" />,
  MarkdownPage: () => <MarkdownPage source={BRIEF} numbered linkNotes />,
  ChessAnalysisLayout: ChessApparatus,
  DocumentationReader: () => <DocumentationReader inventory={DOCS} modules={{ './field-manual-brief.md': BRIEF }} docId={DOCS[0]?.id} showFrontmatter docHref={(id) => `#${id}`} routes={{ docsIndex: '#', components: '#' }} />,
}

const cache = {}
const pending = {}
export function peekPage(name) {
  if (cache[name]) return cache[name]
  if (DIRECT[name]) return (cache[name] = { Component: DIRECT[name] })
  if (!previewOf(name)) return (cache[name] = { note: `${name} has no specimen yet.` })
  return null
}
export function loadPage(name) {
  const hit = peekPage(name)
  if (hit) return Promise.resolve(hit)
  return (pending[name] ??= previewOf(name)().then((m) => (cache[name] = { Component: m.default })))
}
