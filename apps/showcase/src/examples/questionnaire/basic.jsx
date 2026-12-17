import { useState } from 'react'
import { Alert, Button, Questionnaire } from '@kolkrabbi/kol-component'

export const height = 480

const ITEMS = [
  {
    name: 'print',
    prompt: 'Which print would you like?',
    required: true,
    choices: [
      { value: 'harbour', label: 'Harbour at dawn', description: 'The boats before the first light.' },
      { value: 'fjord', label: 'The fjord in March', description: 'Snow on the water\'s edge.' },
      { value: 'night', label: 'Opening night', description: 'The small room, full.' },
    ],
  },
  {
    name: 'extras',
    prompt: 'Anything with it?',
    description: 'Pick as many as you like, or skip.',
    multiple: true,
    choices: [
      { value: 'frame', label: 'An oak frame' },
      { value: 'card', label: 'A handwritten card' },
      { value: 'wrap', label: 'Gift wrapping' },
    ],
  },
  {
    name: 'when',
    prompt: 'When should it arrive?',
    required: true,
    choices: [
      { value: 'week', label: 'This week' },
      { value: 'month', label: 'Within the month' },
    ],
  },
]

export default function QuestionnaireBasic() {
  const [done, setDone] = useState(false)
  const [round, setRound] = useState(0)
  if (done) {
    return <Alert icon="check" className="max-w-md" title="Your order is noted" description="We write when the print is on its way."
      action={<Button size="md" variant="secondary" onClick={() => { setDone(false); setRound(round + 1) }}>Start again</Button>} />
  }
  return <Questionnaire key={round} className="max-w-md" items={ITEMS} submitLabel="Place order" onSubmit={() => setDone(true)} />
}
