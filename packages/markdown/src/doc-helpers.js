/**
 * Shared doc/tag helpers — pure, zero-dependency. Lifted verbatim.
 *
 * These bake in the KOL numbered-doc taxonomy (`categoryLabels`, version
 * conventions, `kolkrabbiPages`). That's correct for a KOL package; a future
 * consumer with a different scheme would parameterize these — not yet needed.
 */

export const capitalise = (value) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : value

/**
 * fileLabel — a rail row's name, taken from the FILENAME (user ruling
 * 2026-08-01).
 *
 * The tree used to label rows from the doc's H1, so `01-tokens.md` (opening
 * `# Foundations — the token system`) rendered as "Foundations" — a row whose
 * name appears nowhere in the folder, and two files whose H1s both began
 * "Foundations" collapsed into two identical rows. A tree that mirrors a
 * folder has to read the folder: what Finder shows is what the sidebar shows.
 *
 *   01-tokens.md             → Tokens
 *   04-layout-breakpoints.md → Layout breakpoints
 *
 * Titles still drive SEARCH and the page header; this is the tree label only.
 */
export const fileLabel = (file = '') => {
  const base = file.split('/').pop()?.replace(/\.md$/i, '') ?? ''
  const named = base.replace(/^\d+(\.\d+)*[-.]?\s*/, '')
  if (!named) return capitalise(base)
  return capitalise(named.replace(/[-_]+/g, ' ').trim())
}

export const isIndexFile = (id) => id.endsWith('-index') && !id.includes('.')

export const extractDocNumber = (id) => {
  if (isIndexFile(id)) {
    const folderMatch = id.match(/^(\d+)-[a-z-]+-index$/)
    if (folderMatch) {
      const major = folderMatch[1].replace(/^0/, '')
      return `${major}.0.0`
    }
    return 'Index'
  }
  const match = id.match(/^(\d+\.\d+\.\d+)/)
  return match ? match[1] : id
}

export const kolkrabbiPages = ['4.1.0', '4.2.0', '4.3.0', '4.4.0']

export const subsectionPrefixes = {
  '4.6': 'Collections',
}

export const categoryLabels = {
  0: 'Docs',
  1: 'Foundation',
  2: 'Design System',
  3: 'Components',
  4: 'Pages',
  5: 'Workshop',
  6: 'Foundry',
  7: 'Research',
  8: 'Operations',
  9: 'CDN',
}

export const cleanTitle = (title, id) => {
  if (isIndexFile(id)) {
    const folderMatch = id.match(/^(\d+)-([a-z-]+)-index$/)
    if (folderMatch) {
      const major = folderMatch[1].replace(/^0/, '')
      return `${categoryLabels[major] || 'Section'} Index`
    }
    return 'Section Index'
  }

  let cleaned = title.replace(/^\d+\.\d+\.\d+\s*/, '')
  cleaned = cleaned.replace(/^[A-Za-z\s]+:\s*/, '')
  cleaned = cleaned.replace(/\s+[—–]\s+.*$/, '')
  cleaned = cleaned.trim() || title

  const versionMatch = id.match(/^(\d+\.\d+)\.(\d+)/)
  if (versionMatch) {
    const majorMinor = versionMatch[1]

    if (kolkrabbiPages.includes(`${majorMinor}.${versionMatch[2]}`)) {
      return `Kolkrabbi ${cleaned}`
    }

    const prefix = subsectionPrefixes[majorMinor]
    if (prefix) {
      const prefixPattern = new RegExp(`^(${prefix}|${prefix.replace(/s$/, '')})(\\s+|$)`, 'i')
      cleaned = cleaned.replace(prefixPattern, '').trim()
      const suffixPattern = new RegExp(`(\\s+|^)(${prefix}|${prefix.replace(/s$/, '')})$`, 'i')
      cleaned = cleaned.replace(suffixPattern, '').trim()
      return `${prefix} ${cleaned}`
    }
  }

  return cleaned
}

const TAG_COLORS = ['blue', 'teal', 'green', 'yellow', 'red', 'orange', 'purple', 'dark']

const NAMESPACE_COLORS = {
  domain: 'blue',
  pattern: 'purple',
  provider: 'orange',
  integration: 'teal',
  project: 'green',
  audience: 'yellow',
  brand: 'red',
  editor: 'teal',
  framework: 'dark',
  archive: 'dark',
}

/** Stable fallback for tags outside the taxonomy — still deterministic, but
 *  only reached when a tag carries no known namespace. */
const hashColor = (s) => {
  let hash = 0
  for (let i = 0; i < s.length; i++) hash = ((hash << 5) - hash + s.charCodeAt(i)) | 0
  return TAG_COLORS[Math.abs(hash) % TAG_COLORS.length]
}

export const getTagColor = (tag) => {
  const namespace = String(tag).replace(/^#/, '').split('/')[0]
  return NAMESPACE_COLORS[namespace] ?? hashColor(namespace)
}

/** Group docs by major version number.
 *
 * Three id dialects are grouped: dotted (`0.0.1-slug`), folder-index
 * (`04-pages-index`), and PLAIN NUMBERED (`04-layout-breakpoints`) — the last
 * one was previously unmatched, so a vault of `NN-slug.md` files produced a
 * tree holding only its INDEX files and every real doc was search-only
 * (fixed 2026-07-30). Multi-word folder names work too: the old
 * `^(\d+)-[a-z]+-index$` rejected any hyphen, silently dropping ids like
 * `09-ds-adoption-index`.
 */
export const groupDocsByMajor = (docs) => {
  const groups = {}
  docs.forEach((d) => {
    const majorMatch = d.id.match(/^(\d+)\./)
    const indexMatch = d.id.match(/^(\d+)-[a-z][a-z0-9-]*-index$/)
    const plainMatch = d.id.match(/^(\d+)-/)

    let major = null
    if (majorMatch) {
      major = majorMatch[1]
    } else if (indexMatch) {
      major = indexMatch[1].replace(/^0/, '')
    } else if (plainMatch) {
      major = plainMatch[1].replace(/^0(?=\d)/, '')
    } else if (isIndexFile(d.id)) {
      const titleMatch = d.title.match(/^(\d+)\./)
      if (titleMatch) {
        major = titleMatch[1]
      }
    }

    if (major !== null) {
      if (!groups[major]) {
        groups[major] = []
      }
      groups[major].push(d)
    }
  })

  Object.keys(groups).forEach((major) => {
    groups[major].sort((a, b) => {
      const aNum = extractDocNumber(a.id)
      const bNum = extractDocNumber(b.id)
      return aNum.localeCompare(bNum, undefined, { numeric: true })
    })
  })

  return groups
}
