import { Questionnaire } from '@kolkrabbi/kol-component'

export const title = 'Your own words'
export const text = 'Give a question `input`, the words the field shows while it is empty, and it takes text in place of choices. Cmd or Ctrl with Enter goes on.'
export const height = 384

const ITEMS = [
  {
    name: 'name',
    prompt: 'What should we call the print?',
    required: true,
    input: 'A title for the back of the frame',
  },
  {
    name: 'note',
    prompt: 'A note for the card?',
    description: 'Leave it empty and the card is blank.',
    input: 'For Nora, on her birthday',
  },
]

export default function QuestionnaireFreeform() {
  return <Questionnaire className="max-w-md" items={ITEMS} submitLabel="Save" onSubmit={() => {}} />
}
