import { useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Checkbox from '../atoms/Checkbox.jsx'
import Progress from '../atoms/Progress.jsx'
import Textarea from '../atoms/Textarea.jsx'
import RadioGroup from '../molecules/RadioGroup.jsx'
import FieldError from '../atoms/FieldError.jsx'

const CARD = 'w-full rounded-[var(--kol-radius-12)] bg-(--kol-state-rest) p-3'

const empty = (v) => v == null || v === '' || (Array.isArray(v) && v.length === 0)

/**
 * Questionnaire — Questions, one at a time. Questions one at a time, with how far you are, Previous, Skip and Next.
 *
 * A question takes one choice, several (`multiple`), or words of your own (`input`). One that is `required` cannot be
 * skipped, and Next asks for an answer first. Enter goes to the next question; the last one submits.
 *
 * @param {Array}    items                   the questions: `{ name, prompt, description, choices, multiple, input, required }`; `choices` are `{ value, label, description }`, `input` the placeholder of a field for your own words
 * @param {Function} onSubmit                `(answers) => void` after the last question, the answers by `name`
 * @param {Object}   [defaultValue]          answers to start from, by `name`
 * @param {ReactNode} [submitLabel='Submit'] the last button's words
 * @param {string}   [className]             extra classes
 */
export default function Questionnaire({ items = [], onSubmit, defaultValue = {}, submitLabel = 'Submit', className = '' }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(defaultValue)
  const [error, setError] = useState(false)
  const head = useRef(null)
  const moved = useRef(false)
  const item = items[step]
  const last = step === items.length - 1
  const value = item ? answers[item.name] : undefined

  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    head.current?.focus()
  }, [step])

  if (!item) return null

  const set = (v) => { setAnswers((a) => ({ ...a, [item.name]: v })); setError(false) }
  const go = (to) => { moved.current = true; setError(false); setStep(to) }
  const next = (skip) => {
    if (!skip && item.required && empty(value)) { setError(true); return }
    const out = skip ? { ...answers, [item.name]: undefined } : answers
    if (skip) setAnswers(out)
    if (last) onSubmit?.(out)
    else go(step + 1)
  }
  const picked = [].concat(value ?? [])

  return (
    <form noValidate className={`flex w-full flex-col gap-6 ${className}`.trim()} onSubmit={(e) => { e.preventDefault(); next(false) }}>
      <div className="flex flex-col gap-2">
        <span className="kol-field-description tabular-nums">Question {step + 1} of {items.length}</span>
        <Progress value={step + 1} max={items.length} ariaLabel={`Question ${step + 1} of ${items.length}`} />
      </div>
      <fieldset key={item.name} aria-describedby={error ? `${item.name}-error` : undefined} className="m-0 flex min-w-0 flex-col gap-4 border-0 p-0">
        <div className="flex flex-col gap-1">
          <h3 ref={head} tabIndex={-1} className="kol-ui-title m-0 text-emphasis outline-none">{item.prompt}</h3>
          {item.description != null && <p className="kol-field-description m-0">{item.description}</p>}
        </div>
        {item.input != null
          ? <Textarea size="md" rows={3} aria-label={item.prompt} placeholder={item.input} value={value ?? ''} onChange={(e) => set(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); next(false) } }} />
          : item.multiple
            ? (
              <div role="group" aria-label={item.prompt} className="flex flex-col gap-2">
                {item.choices.map((c) => {
                  const on = picked.includes(c.value)
                  return (
                    <div key={c.value} className={`${CARD}${on ? ' bg-(--kol-state-on)' : ''}`}>
                      <Checkbox label={c.label} description={c.description} checked={on} invalid={error}
                        onChange={(v) => set(v ? [...picked, c.value] : picked.filter((p) => p !== c.value))} />
                    </div>
                  )
                })}
              </div>
            )
            : (
              <RadioGroup aria-label={item.prompt} name={item.name} options={item.choices} value={value} onChange={set} invalid={error}
                className="gap-2 [&>label]:w-full [&>label]:rounded-[var(--kol-radius-12)] [&>label]:bg-(--kol-state-rest) [&>label]:p-3 [&>label.is-active]:bg-(--kol-state-on)" />
            )}
        {error && <FieldError id={`${item.name}-error`}>{item.input != null ? 'Write an answer to go on.' : 'Pick an answer to go on.'}</FieldError>}
      </fieldset>
      <div className="flex items-center gap-2">
        <Button size="md" variant="primary" disabled={step === 0} onClick={() => go(step - 1)}>Previous</Button>
        <span className="flex-1" />
        {!item.required && <Button size="md" variant="ghost" onClick={() => next(true)}>Skip</Button>}
        <Button size="md" variant="inverse" type="submit">{last ? submitLabel : 'Next'}</Button>
      </div>
    </form>
  )
}
