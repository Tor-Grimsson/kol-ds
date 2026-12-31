import { Output } from '@kolkrabbi/kol-component'

/**
 * @deprecated 2026-12-31 → Output
 *
 * OutputFrame: The old name of a floating `Output`.
 */
export default function OutputFrame({ label, onGo, canvasRef, corner, storageKey, resize, aspect, handles }) {
  return <Output floating={{ corner, storageKey, resize, aspect, handles }} label={`Go to ${label}`} onClick={() => onGo?.()} canvasRef={canvasRef} aspect={canvasRef ? 'auto' : '1 / 1'} ground="black" />
}
