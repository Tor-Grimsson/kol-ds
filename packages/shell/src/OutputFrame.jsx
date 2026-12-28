import { FloatingEdges, FloatingGrip, Tooltip, useFloating } from '@kolkrabbi/kol-component'

/* taxonomy-ok: atom, one button holding a canvas, and what resizes it */

/**
 * OutputFrame: The output's picture, small in the stage's corner. A press goes to where it is made.
 *
 * It stands in a corner of the nearest positioned parent. A drag moves it inside that parent, and a drag from any
 * edge or corner resizes it; neither calls `onGo`. You draw the canvas and set its `aspectRatio`; until then it is square.
 * A frame of another shape than the picture shows the whole picture on black.
 *
 * @param {string} label  what the picture is of; the frame is named "Go to" and this
 * @param {Function} onGo  the press
 * @param {object} canvasRef  the canvas, for you to size and draw
 * @param {'bottom-right'|'bottom-left'|'top-left'|'top-right'} [corner='bottom-right']  the corner it starts in
 * @param {string} [storageKey]  where its place and size are remembered in this browser; unset, nothing is saved
 * @param {'edges'|'grip'|'both'|false} [resize='edges']  what resizes it: any edge or corner with nothing drawn, the grip at the corner across, both, or nothing
 * @param {'locked'|'free'|number} [aspect='locked']  the shape it has, any shape, or a width over height; Shift held turns locked to free and free to locked
 * @param {string[]} [handles]  which of `n e s w ne nw se sw` resize; all eight when unset
 */
const AT = {
  'bottom-right': 'right-4 bottom-4 max-md:right-2 max-md:bottom-2',
  'bottom-left': 'bottom-4 left-4 max-md:bottom-2 max-md:left-2',
  'top-left': 'top-4 left-4 max-md:top-2 max-md:left-2',
  'top-right': 'top-4 right-4 max-md:top-2 max-md:right-2',
}

export default function OutputFrame({ label, onGo, canvasRef, corner = 'bottom-right', storageKey, resize = 'edges', aspect = 'locked', handles }) {
  const { box, onDrag, grip, edges, dragged } = useFloating({ x: 0, y: 0, scale: 1 }, { corner, width: 200, inside: true, storageKey, resize, aspect, handles })
  const sized = box.height !== undefined
  return (
    <div data-output-place onPointerDown={onDrag} style={{ translate: `${box.x}px ${box.y}px`, '--output-scale': box.scale, width: box.width, height: box.height }}
      className={`absolute z-10 w-[calc(200px*var(--output-scale))] max-md:w-[calc(120px*var(--output-scale))] ${AT[corner] ?? AT['bottom-right']}`}>
      <Tooltip label={`Go to ${label}`} asChild>
        <button type="button" data-output-frame aria-label={`Go to ${label}`} onClick={() => { if (!dragged()) onGo?.() }}
          className={`block w-full ${sized ? 'h-full' : ''} cursor-grab touch-none overflow-hidden rounded-[var(--kol-radius-4)] bg-black shadow-[var(--kol-shadow-float)] outline outline-1 outline-ui-line hover:outline-accent-primary focus-visible:outline-2 focus-visible:outline-accent-primary`}>
          <canvas ref={canvasRef} className={`block w-full ${sized ? 'h-full object-contain' : ''}`} style={{ aspectRatio: '1 / 1' }} />
        </button>
      </Tooltip>
      {edges && <FloatingEdges {...edges} />}
      {grip && <FloatingGrip {...grip} />}
    </div>
  )
}
