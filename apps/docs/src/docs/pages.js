import { headingId } from '@kolkrabbi/kol-framework'

const FILES = import.meta.glob('./**/*.md', { query: '?raw', import: 'default', eager: true })
const bare = (part) => part.replace(/^\d+-/, '')
const nameOf = (slug) => `${slug[0].toUpperCase()}${slug.slice(1).replace(/-/g, ' ')}`

/**
 * The pages, read from this folder in its files' order: `<section>/<group>/<page>.md`, and a page's address is its file's
 * place without the numbers. The head of a file holds `title` and `description`; a group's first page holds its `icon`.
 */
export const PAGES = Object.keys(FILES).sort().map((file) => {
  const [, head, source] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(FILES[file])
  const { title, description, icon } = Object.fromEntries([...head.matchAll(/^(\w+): (.+)$/gm)].map(([, key, value]) => [key, value]))
  const [section, group, name] = file.slice(2, -3).split('/').map(bare)
  const toc = [...source.matchAll(/^#{2,3} (.+)$/gm)].map((m) => ({ id: headingId(m[1]), label: m[1] }))
  return { href: `/${section}/${group}/${name}`, crumbs: [nameOf(section), nameOf(group), title], name, section, group, title, description, icon, source, toc }
})

/** DocsRail's `sections`: the folders of this folder, each with its folders of pages. */
export const SECTIONS = [...new Set(PAGES.map((p) => p.section))].map((section) => {
  const inside = PAGES.filter((p) => p.section === section)
  return {
    label: nameOf(section),
    groups: [...new Set(inside.map((p) => p.group))].map((group) => {
      const pages = inside.filter((p) => p.group === group)
      return { slug: group, title: nameOf(group), icon: pages[0].icon, pages }
    }),
  }
})
