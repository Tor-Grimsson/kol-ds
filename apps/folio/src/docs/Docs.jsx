import { useEffect } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useMediaQuery } from '@kolkrabbi/kol-component'
import { MarkdownBody, headingId } from '@kolkrabbi/kol-framework'
import { DocsArticle } from '@kolkrabbi/kol-shell'
import { BLOCKS } from './blocks.jsx'
import { DOCS } from './pages.js'

const PICTURES = Object.fromEntries(Object.entries(import.meta.glob('./_assets/*', { query: '?url', import: 'default', eager: true })).map(([file, url]) => [file.split('/').at(-1), url]))

const renderLink = ({ href, children }) => (href.startsWith('/') ? <Link to={href} className="text-accent-primary underline decoration-1 underline-offset-2 hover:decoration-2">{children}</Link> : undefined)

/** Folio's Docs: the markdown file at this address, drawn as a written page (docs/documentation/10-products/08-docs). */
export default function Docs() {
  const phone = useMediaQuery('(max-width: 767px)')
  const navigate = useNavigate()
  const { pathname, hash, key } = useLocation()
  const page = DOCS.find((p) => p.href === pathname.replace(/\/$/, ''))
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }) }, [hash, key])
  if (!page) return <Navigate to={DOCS[0].href} replace />
  const resolve = ({ name, heading, embed }) => {
    if (embed) return PICTURES[name]
    const to = name ? DOCS.find((p) => p.name === name) : page
    return to && `${to.href}${heading ? `#${headingId(heading)}` : ''}`
  }
  return (
    <DocsArticle key={page.at} current={page.at} file="Folio" pages={DOCS} onNavigate={(href) => navigate(href)} phone={phone}
      title={page.title} lede={page.lede} crumbs={[{ label: 'Folio', onPress: () => navigate('/') }, 'Docs', page.label]}>
      <MarkdownBody variant="article" source={page.source} resolve={resolve} blocks={BLOCKS} renderLink={renderLink} />
    </DocsArticle>
  )
}
