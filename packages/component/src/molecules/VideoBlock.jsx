import Figure from '../atoms/Figure.jsx'

/**
 * getEmbedUrl — The player address for a YouTube or Vimeo link, or null.
 */
export function getEmbedUrl(url) {
  if (!url) return null
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/)
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/)
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`
  return null
}

/**
 * VideoBlock — A video in a Figure, from a file or from YouTube or Vimeo.
 *
 * @param {string}  [url]              a YouTube or Vimeo address, played in their own player
 * @param {string}  [file]             a video file's address, played when there is no `url`
 * @param {string}  [poster]           the picture shown before the file plays
 * @param {string}  [label]            a small line over the frame
 * @param {string}  [caption]          a line under the frame
 * @param {string}  [aspect='5/3']     the frame's shape
 * @param {boolean} [autoplay=false]   the file plays at once, without sound
 * @param {boolean} [muted=false]      the file plays without sound
 * @param {boolean} [controls=true]    the browser's controls on the file
 * @param {boolean} [loop=false]       the file starts again at its end
 * @param {string}  [className]        extra classes
 */
export default function VideoBlock({
  url,
  file,
  poster,
  label,
  caption,
  aspect = '5/3',
  autoplay = false,
  muted = false,
  controls = true,
  loop = false,
  className = '',
}) {
  const embedSrc = getEmbedUrl(url)
  if (!embedSrc && !file) return null

  const isMuted = autoplay ? true : muted

  return (
    <Figure label={label} caption={caption} aspect={aspect} className={className}>
      {embedSrc ? (
        <iframe
          src={embedSrc}
          title={label || caption || 'Embedded video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
          style={{ border: 0 }}
        />
      ) : (
        <video
          src={file}
          poster={poster}
          controls={controls}
          controlsList="nodownload noplaybackrate noremoteplayback"
          autoPlay={autoplay}
          loop={loop}
          muted={isMuted}
          disablePictureInPicture
          disableRemotePlayback
          playsInline
          className="w-full h-full object-cover"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )}
    </Figure>
  )
}
