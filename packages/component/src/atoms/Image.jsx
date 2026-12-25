/**
 * Image — A picture that keeps its space. A picture that keeps its space when it does not load.
 *
 * @param {string}         src               the picture
 * @param {string}         [alt='']          the picture in words
 * @param {string}         [aspectRatio]     width to height, such as `16 / 9`
 * @param {string}         [category]        the kind of picture, shown when it is missing
 * @param {string}         [name]            its name, shown when it is missing
 * @param {'lazy'|'eager'} [loading='lazy']  when the browser loads it
 * @param {string}         [className]       extra classes
 */
import { useState } from 'react'
import AssetPlaceholder from '../utilities/AssetPlaceholder.jsx'

export default function Image({
  src,
  alt = '',
  category,
  name,
  aspectRatio,
  className = '',
  loading = 'lazy',
  ...rest
}) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return <AssetPlaceholder category={category} name={name} aspectRatio={aspectRatio} note="missing" className={className} />
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={`kol-image block max-w-full h-auto ${className}`.trim()}
      style={aspectRatio ? { aspectRatio } : undefined}
      onError={() => setFailed(true)}
      {...rest}
    />
  )
}
