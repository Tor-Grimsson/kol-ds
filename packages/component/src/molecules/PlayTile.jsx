import { useEffect, useRef, useState } from 'react';
import Button from '../atoms/Button.jsx';
import { readCover } from '../utilities/id3.js';

export const formatLength = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function useCover(src) {
  const [cover, setCover] = useState(null);
  useEffect(() => {
    if (!src) return undefined;
    let live = true;
    readCover(src).then((url) => { if (live) setCover(url); }).catch(() => {});
    return () => { live = false; };
  }, [src]);
  return cover;
}

function PlayDisc({ playing, onClick }) {
  return (
    <Button variant="primary" size="md" radius="full" iconOnly={playing ? 'pause-solid' : 'play-solid'} onClick={onClick} aria-label={playing ? 'Pause' : 'Play'} iconSize={24} className="relative kol-play-disc" />
  );
}

/**
 * AudioTile — A square that plays a sound or video. A square of a sound's cover art, or of a video, with a play button on hover.
 *
 * @param {string}    src         the file's address
 * @param {'audio'|'video'} [media='audio']  what the file is
 * @param {string}    [poster]    `video`: the picture shown in the square
 * @param {ReactNode} [fallback]  shown when the file has no cover
 */
export function AudioTile({ media = 'audio', ...props }) {
  return media === 'video' ? <Video {...props} /> : <Audio {...props} />;
}

function Audio({ src, fallback = null }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const cover = useCover(src);
  return (
    <div className="kol-media-tile relative w-full aspect-square rounded overflow-hidden flex items-center justify-center">
      <audio ref={ref} src={src} preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
      {cover ? <img src={cover} alt="" className="absolute inset-0 w-full h-full object-cover" /> : fallback && <div className="absolute inset-0 flex items-center justify-center">{fallback}</div>}
      <PlayDisc playing={playing} onClick={() => (playing ? ref.current.pause() : ref.current.play())} />
    </div>
  );
}

function Video({ src, poster }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  return (
    <div className="kol-media-tile relative w-full aspect-square rounded overflow-hidden flex items-center justify-center">
      <video ref={ref} src={src} playsInline preload="metadata" className={poster ? 'hidden' : 'absolute inset-0 w-full h-full object-cover'} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
      {poster && <img src={poster} alt="" className="absolute inset-0 w-full h-full object-cover" />}
      <PlayDisc playing={playing} onClick={() => (playing ? ref.current.pause() : ref.current.play())} />
    </div>
  );
}
