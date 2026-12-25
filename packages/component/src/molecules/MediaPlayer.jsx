import usePlayback from '../hooks/usePlayback.js'
import PlaybackBar, { clock } from './PlaybackBar.jsx'
import QuickLookFrame from './QuickLookFrame.jsx'
import FileIcon from '../atoms/FileIcon.jsx'
import { useCover } from './PlayTile.jsx'

/**
 * MediaPlayer — Plays a video or an audio file. With a bar to play, scrub and set the volume.
 *
 * @param {'video'|'audio'}             [variant='video']      what plays
 * @param {string}                      src                    the file's address
 * @param {string}                      [poster]               video: the picture before it plays
 * @param {string}                      [ext]                  audio: the file's ending, for its icon when it has no cover
 * @param {Function}                    [onMeta]               `({ w, h, len }) => void` once the file's size and length are known
 * @param {Object}                      [frame]                plays in a Quick Look window; its title, meta, actions, onClose, nav and size
 * @param {'none'|'metadata'|'auto'}    [preload='metadata']   how much the browser loads before play
 * @param {boolean}                     [docked]               the bar under the video, not over it; audio is always docked
 * @param {string}                      [className]            extra classes, without `frame`
 */
export default function MediaPlayer({ variant = 'video', src, poster, ext, onMeta, frame, preload = 'metadata', docked, className = '' }) {
  const audio = variant === 'audio'
  const { ref, handlers, bar } = usePlayback((el) => onMeta?.(audio ? { len: el.duration } : { w: el.videoWidth, h: el.videoHeight, len: el.duration }))
  const cover = useCover(audio && frame ? src : null)
  const media = audio
    ? <audio ref={ref} src={src} preload={preload} {...handlers} />
    : <video ref={ref} src={src} poster={poster} playsInline preload={preload} className={frame ? 'kol-quicklook-media' : 'block w-full'} onClick={bar.onToggle} {...handlers} />

  if (frame) {
    return (
      <QuickLookFrame {...frame} footer={<PlaybackBar {...bar} docked />}>
        {media}
        {audio && (
          <div className="kol-quicklook-audio">
            <div className="kol-quicklook-art">
              {cover
                ? <img src={cover} alt="" className="w-full h-full object-cover" />
                : <FileIcon ext={ext} glyph="music-note" className="w-[52%]" />}
            </div>
            <span className="kol-quicklook-time">Time: <b className="kol-quicklook-time-value">{clock(bar.duration)}</b></span>
          </div>
        )}
      </QuickLookFrame>
    )
  }

  return (
    <div className={`relative ${className}`.trim()}>
      {media}
      <PlaybackBar {...bar} docked={docked ?? audio} />
    </div>
  )
}

