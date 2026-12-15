const mods = import.meta.glob('../kol-icon-set-interface/**/*.svg', { eager: true, query: '?raw', import: 'default' })
const c = {}
for (const [path, svg] of Object.entries(mods)) c[(path.split('/').pop() || '').replace('.svg', '')] = svg
export default c
