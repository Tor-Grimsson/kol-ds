import { Item } from '@kolkrabbi/kol-component'

export const title = 'Opens'
export const text = 'Give it `children` and pressing the row shows them under it, and hides them again. `defaultOpen` starts it open.'

const QUESTIONS = [
  { q: 'How are prints sent?', a: 'Rolled in a hard tube, with tracking, within three days.' },
  { q: 'Can I return a print?', a: 'Yes, within 30 days, in the tube it came in.' },
  { q: 'Do you frame?', a: 'Not yet. Every print fits a standard frame.' },
]

export default function ItemOpen() {
  return (
    <div className="flex w-full max-w-md flex-col gap-1">
      {QUESTIONS.map(({ q, a }, i) => <Item key={q} title={q} defaultOpen={i === 0}>{a}</Item>)}
    </div>
  )
}
