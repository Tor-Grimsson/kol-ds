/* eslint-disable react-hooks/refs -- floating-ui's `refs.setReference` is a callback ref, as in the KOL Tooltip */
import { useState } from 'react'
import ControlSlider from './ControlSlider.jsx'
import { usePopover, PopoverPanel } from '../utilities/Popover.jsx'
import Button from '../atoms/Button.jsx'

export const clock = (s) => `${String(Math.floor((s || 0) / 60)).padStart(2, '0')}:${String(Math.floor((s || 0) % 60)).padStart(2, '0')}`

const RATES = [1, 1.5, 2]

/**
 * PlaybackBar — One tight bar to control playback. Play, skip, scrub, volume and speed for a video or a sound, tight, the timeline taking the width.
 *
 * @param {boolean}  playing                                 it is playing
 * @param {number}   time                                    the seconds played
 * @param {number}   duration                                the seconds in all, the timeline's end
 * @param {number}   [rate=1]                                the speed
 * @param {Function} onToggle                                play or pause
 * @param {Function} onSeek                                  `(seconds) => void`
 * @param {Function} [onVolume]                              `(0 to 1) => void`
 * @param {Function} [onRate]                                `(rate) => void`; without it there is no speed button
 * @param {string}   [place='left-4 right-4 bottom-4 rounded-xl']  where the bar floats over the video
 * @param {boolean}  [docked=false]                          in the flow under the media, in the page's colors, in place of floating over it
 */
export default function PlaybackBar({ playing, time, duration, rate = 1, onToggle, onSeek, onVolume, onRate, place = 'left-4 right-4 bottom-4 rounded-xl', docked = false }) {
  const [volume, setVolume] = useState(100)
  const [open, setOpen] = useState(false)
  const pop = usePopover({ open, onOpenChange: setOpen, placement: 'top' })
  const nextRate = RATES[(RATES.indexOf(rate) + 1) % RATES.length]
  return (
    <div className={`kol-playback-bar flex items-center gap-2 ${docked ? 'kol-playback-bar--docked relative h-10 w-full px-2' : `absolute h-12 px-3 text-ab-white [backdrop-filter:blur(var(--kol-glass-dark-blur-m))] ${place}`}`}>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="xs" iconOnly="skip-back-15" iconSize="var(--kol-playback-icon, 20px)" onClick={() => onSeek(time - 15)} aria-label="Back 15 seconds" />
        <Button variant="ghost" size="xs" iconOnly={playing ? 'pause' : 'play'} iconSize="var(--kol-playback-icon, 20px)" onClick={onToggle} aria-label={playing ? 'Pause' : 'Play'} />
        <Button variant="ghost" size="xs" iconOnly="skip-forward-15" iconSize="var(--kol-playback-icon, 20px)" onClick={() => onSeek(time + 15)} aria-label="Forward 15 seconds" />
      </div>
      <span className="kol-playback-time px-1 tabular-nums">{clock(time)}</span>
      <ControlSlider variant="scrub" className="min-w-0 flex-1" min={0} max={duration || 0} step={0.1} value={time} onChange={onSeek} aria-label="Scrub" />
      <span ref={pop.refs.setReference} {...pop.getReferenceProps()} className="inline-flex">
        <Button variant="ghost" aria-expanded={open} size="xs" iconOnly="speaker" iconSize="var(--kol-playback-icon, 20px)" onClick={() => {}} aria-label="Volume" />
      </span>
      <PopoverPanel popover={pop} className="p-2">
        <ControlSlider direction="vertical" min={0} max={100} value={volume} onChange={(v) => { onVolume?.(v / 100); setVolume(v) }} aria-label="Volume" />
      </PopoverPanel>
      {onRate && (
        <span className="flex items-center gap-1">
          <Button variant="ghost" size="xs" iconOnly="chevrons-right" iconSize="var(--kol-playback-icon, 20px)" onClick={() => onRate(nextRate)} aria-label={`Playback speed ${rate}× — next ${nextRate}×`} />
          {rate !== 1 && <span className="kol-playback-rate tabular-nums">{rate}×</span>}
        </span>
      )}
    </div>
  )
}
