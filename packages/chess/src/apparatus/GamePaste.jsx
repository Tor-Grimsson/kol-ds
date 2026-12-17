import { useLayoutEffect, useState } from 'react'
import { Button, Textarea, usePopover, PopoverPanel } from '@kolkrabbi/kol-component'
import { resolveGameInput } from '../utils/resolveGame.js'

/**
 * GamePaste — Paste a game as PGN or URL. It takes a PGN, or a chess.com URL of one of the player's own games. A ghost Button opens a
 * popover with a Textarea; Load game resolves the input and hands `onLoad` the game in the shape
 * `ChessControlsProvider externalGame` takes. A URL is looked up in the archive through `chessData`
 * (`loadFullDataset`, `getGamePgnByIdAsync`); a PGN needs no adapter.
 *
 * @param {Object}   chessData  the game-data adapter (the one `GameArchiveTable` takes)
 * @param {Function} onLoad     (game) => void
 * @param {boolean}  [open]     the popover held open by the caller; with it, `onOpenChange(open)` reports each change
 * @param {boolean}  [trigger=true]  false draws no button: the caller opens it with `open` (a menu row) and the popover hangs off `anchor`
 * @param {Object}   [anchor]   a ref to the element the popover hangs off when there is no trigger
 */
export default function GamePaste({ chessData, onLoad, open: openProp, onOpenChange, trigger = true, anchor }) {
  const [openOwn, setOpenOwn] = useState(false)
  const open = openProp ?? openOwn
  const setOpen = (v) => { setOpenOwn(v); onOpenChange?.(v) }
  const [input, setInput] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const popover = usePopover({ open, onOpenChange: setOpen })
  useLayoutEffect(() => { if (!trigger && anchor?.current) popover.refs.setReference(anchor.current) }, [trigger, anchor, open, popover.refs])

  const handleLoad = async () => {
    setBusy(true)
    setError(null)
    try {
      onLoad(await resolveGameInput(input, chessData))
      setOpen(false)
      setInput('')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      {trigger && (
        <Button
          variant="ghost"
          size="xs"
          iconLeft="edit"
          ref={popover.refs.setReference}
          {...popover.getReferenceProps()}
        >
          Paste game
        </Button>
      )}
      <PopoverPanel popover={popover}>
        <div className="flex w-[420px] flex-col gap-2 p-3">
          <Textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            rows={6}
            placeholder={'Paste a PGN (chess.com Share → PGN)\nor a chess.com URL of one of your own games'}
          />
          {error && <p className="kol-mono-12 text-fg-64">{error}</p>}
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="xs" onClick={handleLoad} disabled={busy || !input.trim()}>
              {busy ? 'Loading…' : 'Load game'}
            </Button>
          </div>
        </div>
      </PopoverPanel>
    </>
  )
}
