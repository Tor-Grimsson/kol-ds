import { forwardRef } from 'react'

export const A4 = { width: 794, height: 1123, margin: 48 }

/**
 * A4Page: One sheet of A4 paper. 794 by 1123, with its shadow. What stands on it is yours.
 *
 * Printed, each one is one A4 page. Its look is kol-theme's `.kol-a4-sheet`. Lay it in an A4Canvas for the ground, the
 * zoom and the drag.
 *
 * @param {string}      [as='section']  the element it is drawn as
 * @param {string}      [label]         its name, such as "Resume, page 1 of 2"
 * @param {number}      [margin=48]     the white round the content; 0 for content that sets its own
 * @param {boolean}     [grow=false]    as tall as its content, and never under one sheet
 * @param {string}      [paper]         the paper's colour, white when unset
 * @param {ReactNode}   children        what is on the page
 * @param {string}      [className]     extra classes
 * @param {Object}      [style]         on the page, last
 */
const A4Page = forwardRef(function A4Page({ as: Tag = 'section', label, margin = A4.margin, grow = false, paper, className = '', style, children, ...rest }, ref) {
  return (
    <Tag ref={ref} aria-label={label} data-grow={grow || undefined} className={`kol-a4-sheet shrink-0 ${className}`.trim()}
      style={{ padding: margin, ...(paper && { background: paper }), ...style }} {...rest}>
      {children}
    </Tag>
  )
})
export default A4Page
