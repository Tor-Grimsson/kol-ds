import { useLayoutEffect, useRef, useState } from 'react'
import { Badge, IconLoader, Tag } from '@kolkrabbi/kol-component'
import { getTagColor } from '@kolkrabbi/kol-markdown'
import { useTagMode } from '../tags/index.js'
import TagPath from '../tags/TagPath.jsx'

const FIELD_ICONS = {
  file: 'file',
  title: 'type',
  type: 'library',
  status: 'check',
  updated: 'refresh',
  created: 'plus',
  verified: 'shield-check',
  description: 'message',
  audience: 'user',
  aliases: 'repeat',
  sources: 'code',
  superseded_by: 'arrow-right',
  drift: 'alert-triangle',
  version: 'hash-01',
  tags: 'hash-02',
  id: 'hash-01',
  reuses: 'repeat',
  slug: 'external-link',
  source: 'code',
  imported_from: 'arrow-right',
  type_styles: 'type',
  classes: 'library',
  tokens: 'hash-01',
  composes: 'component-01',
  in_sets: 'grid',
  used_in: 'layers',
  date: 'journal',
  category: 'folder',
  modified: 'edit',
}

const FIELD_LABELS = {
  file: 'File',
  title: 'Title',
  type: 'Type',
  status: 'Status',
  updated: 'Updated',
  created: 'Created',
  verified: 'Verified',
  description: 'Description',
  audience: 'Audience',
  aliases: 'Aliases',
  sources: 'Sources',
  superseded_by: 'Superseded by',
  drift: 'Drift',
  version: 'Version',
  tags: 'Tags',
  source: 'Source',
  imported_from: 'Imported from',
  type_styles: 'Type styles',
  classes: 'Classes',
  tokens: 'Tokens',
  composes: 'Composes',
  in_sets: 'In sets',
  used_in: 'Used in',
  date: 'Date',
  category: 'Category',
  modified: 'Modified',
}

const humanise = (key) => {
  const words = String(key).replace(/[-_]+/g, ' ').trim()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

const FIELD_ORDER = [
  'title', 'type', 'status', 'created', 'updated', 'tags',
  'description', 'aliases', 'sources',
  'verified', 'audience', 'superseded_by', 'drift',
  'category', 'date', 'modified', 'version',
]

const HIDDEN = new Set(['related', 'aliases'])

const CASED_VALUE_FIELDS = new Set(['type', 'status'])
const STATUS_TONE = { active: 'success', canonical: 'info', draft: 'warning', archived: 'error', superseded: 'error', deprecated: 'error' }

/** Contract order first, then anything else the doc carries, alphabetically. A consumer's
 * `fields[key].order` places a key at that index of the list; `hidden` drops it. */
const orderFields = (metadata, fields = {}) => {
  const present = Object.keys(metadata).filter(
    (k) => !(fields[k]?.hidden ?? HIDDEN.has(k)) && metadata[k] != null && metadata[k] !== '' &&
      !(Array.isArray(metadata[k]) && metadata[k].length === 0)
  )
  const placed = present.filter((k) => Number.isFinite(fields[k]?.order))
  const known = FIELD_ORDER.filter((k) => present.includes(k) && !placed.includes(k))
  const rest = present.filter((k) => !FIELD_ORDER.includes(k) && !placed.includes(k)).sort()
  const list = [...known, ...rest]
  for (const k of placed.sort((a, b) => fields[a].order - fields[b].order)) list.splice(Math.min(fields[k].order, list.length), 0, k)
  return list
}

const URL_RE = /^https?:\/\//
const LINK_CLS = 'text-emphasis underline decoration-fg-16 underline-offset-2 hover:decoration-current break-all'
const printValue = (v) => {
  const s = String(v)
  return URL_RE.test(s) ? <a href={s} target="_blank" rel="noreferrer" className={LINK_CLS}>{s.replace(URL_RE, '').replace(/\/$/, '')}</a> : s
}
const DEFAULT_ICON = 'hash-01'

const DATE_FIELDS = new Set(['updated', 'created', 'verified', 'date', 'modified'])

const formatDate = (dateStr) => {
  if (!dateStr) return null
  const d = new Date(dateStr)
  if (isNaN(d)) return dateStr
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '.')
}

/**
 * @param {Object} [fields]  per-key config from the consumer, merged over this file's tables:
 *                           `{ [key]: { label, icon, order, hidden, render(value, metadata) } }`
 *                           (2026-10-05, kol-website /workshop). No config is the output as before,
 *                           apart from URL values as links and the default icon.
 */
const DocsFrontmatter = ({ metadata, docId, fields: config = {} }) => {
  const { openTagMode } = useTagMode()
  const bodyRef = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const [overflowing, setOverflowing] = useState(false)

  const fields = metadata ? orderFields(metadata, config) : []

  useLayoutEffect(() => {
    const el = bodyRef.current
    if (el) setOverflowing(el.scrollHeight > el.clientHeight + 1)
  }, [metadata, expanded])

  if (fields.length === 0) return null

  const capped = !expanded

  return (
    <div className="docs-frontmatter">
      <p className="shell-sidebar-label kol-doc-eyebrow">Frontmatter</p>
      <div
        ref={bodyRef}
        className={`docs-frontmatter-body${capped ? ' docs-frontmatter-body--capped' : ''}`}
      >
      {fields.map((key) => {
        const value = metadata[key]
        const cfg = config[key] ?? {}
        const icon = cfg.icon ?? FIELD_ICONS[key] ?? DEFAULT_ICON

        return (
          <div key={key} className="docs-frontmatter-row">
            <span className="docs-frontmatter-key kol-helper-12 text-meta">
              {icon && <IconLoader name={icon} size={14} className="text-oq-48" />}
              {cfg.label ?? FIELD_LABELS[key] ?? humanise(key)}
            </span>
            <span className="docs-frontmatter-value kol-mono-12 text-strong">
              {cfg.render ? cfg.render(value, metadata) : key === 'tags' && Array.isArray(value) ? (
                <span className="flex flex-wrap gap-1.5">
                  {value.map((tag) => (
                    <Tag key={tag} color={getTagColor(tag)} onClick={() => openTagMode(tag)}>
                      <TagPath tag={tag} />
                    </Tag>
                  ))}
                </span>
              ) : DATE_FIELDS.has(key) ? (
                formatDate(String(value))
              ) : key === 'status' && STATUS_TONE[String(value).toLowerCase()] ? (
                <Badge variant={STATUS_TONE[String(value).toLowerCase()]} size="sm">{humanise(String(value))}</Badge>
              ) : CASED_VALUE_FIELDS.has(key) ? (
                humanise(String(value))
              ) : Array.isArray(value) ? (
                <span className="docs-frontmatter-list">
                  {value.map((item, i) => (
                    <span key={i} className="break-all">{printValue(item)}</span>
                  ))}
                </span>
              ) : (
                printValue(value)
              )}
            </span>
          </div>
        )
      })}
        {capped && overflowing && <div className="docs-frontmatter-fade" aria-hidden="true" />}
      </div>
      {(overflowing || expanded) && (
        <button
          type="button"
          className="docs-frontmatter-toggle kol-helper-12 text-meta"
          onClick={() => setExpanded((v) => !v)}
        >
          <IconLoader name={expanded ? 'chevron-up' : 'chevron-down'} size={14} />
          {expanded ? 'Collapse' : 'Expand'}
        </button>
      )}
    </div>
  )
}

export default DocsFrontmatter
