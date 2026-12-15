import assert from 'node:assert/strict'
import { addressOf, isHome, isListedShelf, listedPlaces, ownPlaces, routedPlaces, setPlaces, switcherPlaces, trailOf } from './features.js'

const El = () => null
const resume = { id: 'resume', label: 'Resume', path: '/resume', element: El, children: [{ path: '/resume', label: 'Source' }, { path: '/resume/library', label: 'Library' }] }
const tools = { id: 'tools', label: 'Tools', children: [{ label: 'Media', path: '/media', element: El, children: [{ label: 'Browse', path: '/media/browse', element: El }] }, { label: 'Notes', path: '/notes', element: El }] }
const labels = (path) => trailOf(path).map((p) => p.label)

setPlaces([resume])
assert.deepEqual(ownPlaces().map((p) => p.id), ['resume', 'print'])
assert.deepEqual(listedPlaces(), [])

setPlaces([resume], [{ id: 'dashboard', label: 'Dashboard', path: '/dashboard', element: El }, 'resume', 'brand', tools, 'nothing'], [{ id: 'brand', label: 'Brand' }, { id: 'work', label: 'Work' }])
assert.deepEqual(ownPlaces().map((p) => p.id), ['print'])
assert.deepEqual(listedPlaces().map((p) => p.id), ['dashboard', 'resume', 'brand', 'tools'])
assert.deepEqual(switcherPlaces().map((p) => p.id), ['dashboard', 'resume', 'tools', 'print'])
assert.deepEqual(['/', '/landing', '/dashboard'].map(isHome), [true, true, false])
assert.equal(isListedShelf('brand'), true)
assert.equal(isListedShelf('work'), false)
assert.deepEqual(routedPlaces().map((p) => p.path), ['/print', '/dashboard', '/resume', '/media', '/media/browse', '/notes'])
assert.equal(addressOf(tools), '/media')
assert.equal(addressOf(listedPlaces()[2]), '/?shelf=brand')
assert.deepEqual(labels('/media/browse/x'), ['Tools', 'Media', 'Browse'])
assert.deepEqual(labels('/media/other'), ['Tools', 'Media'])
assert.deepEqual(labels('/resume'), ['Resume', 'Source'])
assert.deepEqual(labels('/resume/t/rail'), ['Resume'])
assert.deepEqual(labels('/resume/library'), ['Resume', 'Library'])
assert.deepEqual(labels('/mediation'), [])
console.log('features: ok')
