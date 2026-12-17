import React from 'react'

/**
 * Divider — A thin line between two things.
 *
 * @param {'horizontal'|'vertical'} [variant='horizontal']  the direction
 * @param {number|'fill'}           [height=16]             the height of a vertical line, or `fill` for the whole row
 * @param {string}                  [opacity='08']          how strong the line is, from 01 to 96
 * @param {'fg'|'oq'}               [ink='fg']              see-through, or a solid grey with `oq`
 * @param {string}                  [color]                 a color of your own
 * @param {string}                  [className]             extra classes
 */
const Divider = ({ variant = 'horizontal', className = '', opacity = '08', height = 16, ink = 'fg', color }) => {
  const isVertical = variant === 'vertical'
  const opacityClass = color ? '' : `bg-${ink}-${opacity}`
  const fill = color ? { backgroundColor: color } : undefined

  if (isVertical) {
    if (height === 'fill') {
      return (
        <div className={`flex self-stretch ${className}`.trim()}>
          <div className={opacityClass} style={{ width: '1px', ...fill }} />
        </div>
      )
    }
    return (
      <div className={`flex self-center items-center justify-center ${className}`.trim()} style={{ height }}>
        <div className={opacityClass} style={{ width: '1px', height: '100%', ...fill }} />
      </div>
    )
  }

  return (
    <div className={className}>
      <div className={`${opacityClass} h-px w-full`.trim()} style={fill} />
    </div>
  )
}

export default Divider
