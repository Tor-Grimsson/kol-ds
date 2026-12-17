import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Input from '../atoms/Input.jsx'

/**
 * PasswordInput — A password field with an eye that shows what was typed.
 *
 * @param {boolean}  [revealed]        shown or hidden, when you hold it; leave it out and the field keeps its own
 * @param {Function} [onRevealChange]  `(revealed) => void`
 * @param {string}   [revealLabel]     the name of the eye; `Show password` or `Hide password` when left out
 */
export default function PasswordInput({ revealed, onRevealChange, revealLabel, ...rest }) {
  const [own, setOwn] = useState(false)
  const shown = revealed ?? own
  const toggle = () => { if (revealed === undefined) setOwn(!shown); onRevealChange?.(!shown) }
  return (
    <Input
      type={shown ? 'text' : 'password'}
      autoComplete="current-password"
      {...rest}
      slotRight={
        <button
          type="button"
          aria-label={revealLabel ?? (shown ? 'Hide password' : 'Show password')}
          aria-pressed={shown}
          onMouseDown={(e) => e.preventDefault()}
          onClick={toggle}
          className="inline-flex items-center justify-center shrink-0 cursor-pointer text-oq-64 hover:text-oq-96 transition-colors outline-none focus-visible:[box-shadow:var(--kol-app-focus)] rounded-full"
        >
          <IconLoader name={shown ? 'eye-off' : 'eye-on'} size={16} />
        </button>
      }
    />
  )
}
