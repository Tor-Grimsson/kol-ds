import Figure from '../atoms/Figure.jsx'
import Image from '../atoms/Image.jsx'

/**
 * ImageBlock — A picture in a Figure, cropped to the frame.
 *
 * @param {string} src             the picture's address
 * @param {string} [alt='']        the picture in words
 * @param {string} [label]         a small line over the frame
 * @param {string} [caption]       a line under the frame
 * @param {string} [aspect='5/3']  the frame's shape
 * @param {string} [className]     extra classes
 */
export default function ImageBlock({ src, alt = '', label, caption, aspect = '5/3', className = '' }) {
  return (
    <Figure label={label} caption={caption} aspect={aspect} className={className}>
      <Image
        src={src}
        alt={alt}
        className="object-cover"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </Figure>
  )
}
