export const LIBRARY_MODULES = import.meta.glob('./library/**/*.md', { query: '?raw', import: 'default', eager: true })
const URLS = import.meta.glob('./library/**/*.{pdf,svg,png,jpg}', { query: '?url', import: 'default', eager: true })
export const LIBRARY_FILES = Object.entries(URLS).map(([path, url]) => {
  const key = path.replace('./library/', '')
  return { key, name: key.split('/').pop(), url }
})
export const LIBRARY_ROOT = './library/'
