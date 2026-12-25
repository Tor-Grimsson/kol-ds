// Library masters snapshot. READ ONLY. Paste into a use_figma call on pkH8n7uJB7rIZltD92GtFk.
// Reads every page under "Library" and "UI Views" and returns one short row per master.
// The text is longer than one result may be: run it with PART 0, then once per part it names.
// kol-masters-join.mjs puts the parts together and writes figma/masters.json.
const PART = 0

const SIZE = 18000
const bare = (n) => n.replace(/[\s\u3000]*↳[\s\u3000]*/, '')
const chapters = {}
let chapter = null
for (const p of figma.root.children) {
  if (p.name === '---') chapter = null
  else if (p.name.startsWith('➤')) chapters[(chapter = p.name.slice(1).trim())] = []
  else if (chapter) chapters[chapter].push(p)
}
const library = chapters['Library']
const libraryIds = new Set(library.map((p) => p.id))

const HIDDEN = /^_(held|trash|stash)/
const up = (n) => { const a = []; for (let p = n.parent; p && p.type !== 'PAGE'; p = p.parent) a.push(p); return a }
const pageOf = (n) => { let p = n; while (p && p.type !== 'PAGE') p = p.parent; return p }
// The frame directly in a section: a master's doc frame (Specimen) or a showcase page frame (Example).
const frameOf = (n, a) => { const i = a.findIndex((p) => p.type === 'SECTION'); return i > 0 ? a[i - 1] : i === 0 ? n : null }
const showcase = {}
const isShowcase = (f) => !!f && (showcase[f.id] ??= 'children' in f && f.children.some((c) => c.name === 'Example'))
const masters = []
const icons = []
const placed = {} // put there by hand: on the page, in a master, anywhere in a slot
const nested = {} // carried inside another instance
const retired = {} // main component is off the library pages
const about = {}
// The nearest slot or instance above says whether it was placed in a slot or came with an instance.
const isPlaced = (n, a) => n.id[0] !== 'I' || (a.find((p) => p.type === 'SLOT' || p.type === 'INSTANCE') || {}).type === 'SLOT'

for (const page of [...library, ...chapters['UI Views']]) {
  await figma.setCurrentPageAsync(page)
  const pageName = bare(page.name)
  if (libraryIds.has(page.id)) {
    for (const n of page.findAllWithCriteria({ types: ['COMPONENT', 'COMPONENT_SET'] })) {
      if (n.parent.type === 'COMPONENT_SET') continue
      const a = up(n)
      if ([n, ...a].some((p) => HIDDEN.test(p.name)) || isShowcase(frameOf(n, a))) continue
      const set = n.type === 'COMPONENT_SET'
      if (pageName === 'Iconset') { icons.push(`${set ? 'S' : 'C'}${n.id} ${n.name}`); continue }
      const section = a.find((p) => p.type === 'SECTION')
      masters.push([
        n.name, n.id, set ? 'S' : 'C', pageName, section ? section.name : null, set ? n.children.length : 1, 0,
        Object.entries(n.componentPropertyDefinitions).map(([k, d]) => d.type === 'VARIANT'
          ? [k, d.variantOptions]
          : [k.replace(/#[^#]*$/, ''), { TEXT: 'T', BOOLEAN: 'B', INSTANCE_SWAP: 'I', SLOT: 'L' }[d.type] || d.type]),
      ])
    }
  }
  for (const n of page.findAllWithCriteria({ types: ['INSTANCE'] })) {
    const a = up(n)
    const frame = frameOf(n, a)
    if (isShowcase(frame) || a.some((p) => HIDDEN.test(p.name))) continue
    const main = await n.getMainComponentAsync()
    if (!main || main.remote) continue
    const m = main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent : main
    if (!about[m.id]) {
      const p = pageOf(m)
      const f = frameOf(m, up(m))
      about[m.id] = { library: !!p && libraryIds.has(p.id), home: f && f.id }
    }
    if (!about[m.id].library) { retired[m.name] = (retired[m.name] || 0) + 1; continue }
    if (a.some((p) => p.id === m.id)) continue
    // A sample in the master's own doc frame does not count; a use inside another master there does.
    if (frame && frame.id === about[m.id].home && !a.some((p) => p.type === 'COMPONENT')) continue
    const count = isPlaced(n, a) ? placed : nested
    count[m.id] = (count[m.id] || 0) + 1
  }
}

for (const m of masters) m[6] = placed[m[1]] || 0
const onlyNested = masters.filter((m) => !m[6] && nested[m[1]]).map((m) => m[0])
const text = [...masters.map((m) => JSON.stringify(m)), 'icons', ...icons].join('\n')
const parts = Math.ceil(text.length / SIZE)
const check = JSON.stringify({ masters: masters.length, icons: icons.length, onlyNested, retired })
return `kol-masters part ${PART} of ${parts} ${check}\n` + text.slice(PART * SIZE, (PART + 1) * SIZE)
