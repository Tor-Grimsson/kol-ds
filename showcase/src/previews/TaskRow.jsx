import { useState } from 'react'
import { TaskRow, InlineAddRow } from '@kolkrabbi/kol-component'

export const stage = 'lg'

export default function TaskRowPreview() {
  const [done, setDone] = useState(false)
  return <TaskRow title="Design the Tasks tab (Briefs / Todos / Other)" date="2026-07-01" done={done} onDone={setDone} onDate={() => {}} />
}

export function examples() {
  return <TaskPanel />
}

function TaskPanel() {
  const [tasks, setTasks] = useState([{ id: 1, title: 'Design the Tasks tab (Briefs / Todos / Other)', date: '2026-07-01', done: false }])
  return (
    <div className="flex w-full max-w-[940px] flex-col gap-3 rounded-(--kol-radius-4) bg-surface-secondary p-6">
      {tasks.map((t) => (
        <TaskRow key={t.id} title={t.title} date={t.date} done={t.done} onDone={(v) => setTasks((ts) => ts.map((x) => (x.id === t.id ? { ...x, done: v } : x)))} onDate={() => {}} />
      ))}
      <InlineAddRow size="sm" label="New brief" onAdd={(title) => setTasks((ts) => [...ts, { id: Date.now(), title, done: false }])} />
    </div>
  )
}
