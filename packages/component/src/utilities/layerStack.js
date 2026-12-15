const stack = []

export function pushLayer() {
  const id = {}
  stack.push(id)
  return id
}

export function popLayer(id) {
  const i = stack.indexOf(id)
  if (i !== -1) stack.splice(i, 1)
}

export const isTopLayer = (id) => stack[stack.length - 1] === id

const layers = []
const subscribers = new Set()
const tell = () => subscribers.forEach((fn) => fn())

export function openLayer(el) {
  layers.push(el)
  tell()
  return () => {
    const i = layers.indexOf(el)
    if (i !== -1) layers.splice(i, 1)
    tell()
  }
}

export function subscribeLayers(fn) {
  subscribers.add(fn)
  return () => subscribers.delete(fn)
}

export function layerCovers(el) {
  let i = layers.length - 1
  while (i >= 0 && !layers[i].contains(el)) i--
  return i < layers.length - 1
}
