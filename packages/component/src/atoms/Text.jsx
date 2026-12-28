const VARIANT = {
  title: 'kol-ui-title',
  body: 'kol-ui-body',
  label: 'kol-ui-label',
  row: 'kol-ui-row',
  help: 'kol-ui-help',
  value: 'kol-ui-value',
  meta: 'kol-ui-meta',
  mono: 'kol-mono-12',
}
const INK = {
  emphasis: 'text-surface-on-primary',
  scream: 'text-scream',
  strong: 'text-strong',
  body: 'text-body',
  meta: 'text-[var(--kol-fg-meta)]',
  quiet: 'text-[var(--kol-ui-meta-ink,var(--kol-fg-48))]',
}

/**
 * Text: A line of words in KOL's text styles. A help line, a status, a group's label, a value or a title, where no
 * other part draws the words.
 *
 * A link inside it is underlined. The words of a control are its `LabeledControl`'s, and a page's are `SectionText`'s.
 *
 * @param {'title'|'body'|'label'|'row'|'help'|'value'|'meta'|'mono'} [variant]  what the words are; unset, the style of what holds them
 * @param {'emphasis'|'scream'|'strong'|'body'|'meta'|'quiet'}        [ink]      how strong they are, from the text color down; `quiet` is the solid grey of a second line; unset, the color of what holds them
 * @param {ElementType} [as='span']   the element, such as `p` or `h2`
 * @param {string}      [className]   where it stands; never its look
 * @param {ReactNode}   children      the words
 */
export default function Text({ variant, ink, as: Tag = 'span', className = '', children, ...rest }) {
  return (
    <Tag {...rest} className={`${VARIANT[variant] ?? ''} ${INK[ink] ?? ''} [&_a]:underline [&_a]:underline-offset-2 ${className}`.replace(/\s+/g, ' ').trim()}>
      {children}
    </Tag>
  )
}
