import ActionButton from './ActionButton.jsx'

/**
 * CopyButton — Copies text to the clipboard.
 *
 * @param {string|Function} text         the text, or a function that returns it
 * @param {string}          [className]  extra classes
 */
export default function CopyButton({ text, className = '', ...props }) {
  return (
    <ActionButton
      icon="copy"
      confirmIcon="check"
      label="Copy to clipboard"
      confirmLabel="Copied"
      size="xs"
      className={className}
      onAction={async () => {
        try {
          await navigator.clipboard.writeText(typeof text === 'function' ? text() : String(text ?? ''))
        } catch {
        }
      }}
      {...props}
    />
  )
}
