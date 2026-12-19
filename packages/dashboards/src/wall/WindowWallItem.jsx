import { useEffect, useRef, useState } from 'react'
import { Button, Field, FieldLabel, Input, ModalDialog } from '@kolkrabbi/kol-component'

const FIELDS = {
  task: [['title', 'Title', 'text'], ['source', 'Source', 'text']],
  event: [['label', 'Title', 'text'], ['date', 'Date', 'date'], ['time', 'Starts', 'time'], ['end', 'Ends', 'time']],
  project: [['title', 'Title', 'text'], ['done', 'Done', 'number'], ['all', 'Of', 'number']],
}
const TITLES = { task: ['New task', 'Edit task'], event: ['New event', 'Edit event'], project: ['New project', 'Edit project'] }

/**
 * WindowWallItem — DashboardWall's window for adding or editing one item: a task, an event or a project.
 *
 * @param {'task'|'event'|'project'} kind
 * @param {object}   item     the item as it is, or the new item's starting values
 * @param {boolean}  isNew    a new item: no Delete
 * @param {(item) => void} onSave   the item as it becomes
 * @param {() => void}     onDelete
 * @param {() => void}     onClose
 * @param {Element}        [container]  draw inside this box (the wall in full screen) in place of the page
 */
export default function WindowWallItem({ kind, item, isNew, onSave, onDelete, onClose, container }) {
  const [vals, setVals] = useState(() => ({ ...item }))
  const form = useRef(null)
  useEffect(() => {
    const f = requestAnimationFrame(() => form.current?.querySelector('input')?.focus())
    return () => cancelAnimationFrame(f)
  }, [])
  const fields = FIELDS[kind]
  const submit = (e) => {
    e.preventDefault()
    const next = { ...vals }
    if (kind === 'project') { next.done = Number(next.done) || 0; next.all = Math.max(1, Number(next.all) || 1) }
    if (!String(next[fields[0][0]] ?? '').trim()) return
    onSave(next)
  }
  return (
    <ModalDialog open container={container} onClose={onClose} title={TITLES[kind][isNew ? 0 : 1]}
      footer={(
        <>
          {!isNew && <Button variant="destructive" onClick={onDelete}>Delete</Button>}
          <span className="flex-1" />
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="accent" type="submit" form="kol-dash-wall-item">Save</Button>
        </>
      )}>
      <form ref={form} id="kol-dash-wall-item" onSubmit={submit} className="flex flex-col gap-3 px-4 pb-4" data-window="wall-item" data-kind={kind}>
        {fields.map(([key, label, type]) => (
          <Field key={key}>
            <FieldLabel>{label}</FieldLabel>
            <Input type={type} name={key} value={vals[key] ?? ''} onChange={(e) => setVals((o) => ({ ...o, [key]: e.target.value }))} />
          </Field>
        ))}
      </form>
    </ModalDialog>
  )
}
