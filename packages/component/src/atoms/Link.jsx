import ButtonBase from './ButtonBase.jsx'

/**
 * Link — A small text button, for an action inside a line of text.
 *
 * @param {ReactNode} children     the words
 * @param {Function}  [onClick]    called on a press
 * @param {string}    [href]       an address; it becomes a link
 * @param {string}    [className]  extra classes
 */
export default function Link({ children, className = '', ...rest }) {
  return (
    <ButtonBase className={`kol-link shrink-0 whitespace-nowrap hover:underline ${className}`} {...rest}>
      {children}
    </ButtonBase>
  )
}
