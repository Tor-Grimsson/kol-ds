import Button from '../atoms/Button.jsx'

/**
 * MobileActionsPill — An open file's two actions on a phone. kol-fxr's MobileActionsPill (lifted 2026-12-09): 96 by 44 on
 * oq-16: the comments glyph (24) and more (20), each its own press, 48 by 44.
 *
 * @param {Function} [onComments]
 * @param {Function} [onMore]
 */
export default function MobileActionsPill({ onComments, onMore }) {
  return (
    <div className="flex h-11 w-24 shrink-0 items-center justify-between overflow-hidden rounded-full bg-(--kol-oq-16) text-surface-on-primary" data-mobile-actions-pill>
      <Button variant="ghost" iconOnly="message" iconSize={24} aria-label="Comments" onClick={onComments} className="h-11 w-12 rounded-none" />
      <Button variant="ghost" iconOnly="more" iconSize={20} aria-label="More" onClick={onMore} className="h-11 w-12 rounded-none" />
    </div>
  )
}
