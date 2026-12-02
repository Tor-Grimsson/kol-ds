/* THE LAYER STACK — which open overlay owns the keyboard (2026-09-23). Every overlay and drawer
 * listened for Escape and Tab on `document`, so with a sheet open over a drawer one Escape closed
 * BOTH, and two focus traps fought over Tab. Each layer pushes itself on open and pops on close;
 * only the top one answers. Order is open order, which is stacking order. */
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

/* THE OPEN LAYERS (TooltipUnderOpenLayer, kol-fxr 2026-11-29): every open popover layer registers its element here, in
 * open order: PopoverLayer (ModalDialog, the windows beside a rail) and the floating-ui floats PopoverPanel draws (Menu,
 * Dropdown's list, every usePopover panel). A list apart from the keyboard stack above, so which layer answers Escape and
 * Tab is unchanged. Tooltip reads it: no tip opens while a layer that does not hold its trigger is open over it. */
const layers = []
const subscribers = new Set()
const tell = () => subscribers.forEach((fn) => fn())

/* `el` is open; the return closes it */
export function openLayer(el) {
  layers.push(el)
  tell()
  return () => {
    const i = layers.indexOf(el)
    if (i !== -1) layers.splice(i, 1)
    tell()
  }
}

/* `fn()` on every open and close; the return unsubscribes */
export function subscribeLayers(fn) {
  subscribers.add(fn)
  return () => subscribers.delete(fn)
}

/* true when a layer that does not hold `el` was opened after the last one that does (a Dropdown's list in a dialog: the
 * dialog's buttons are covered, the list's rows are not) */
export function layerCovers(el) {
  let i = layers.length - 1
  while (i >= 0 && !layers[i].contains(el)) i--
  return i < layers.length - 1
}
