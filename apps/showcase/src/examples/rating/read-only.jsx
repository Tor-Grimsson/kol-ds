import { ColorLabel, Rating, RatingFlag } from '@kolkrabbi/kol-component'

export const title = 'Read only'
export const text = 'It shows the value and takes no press. A flag or a label that is not set draws nothing.'

export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <Rating readOnly value={4} />
      <ColorLabel readOnly value="blue" />
      <RatingFlag readOnly value="reject" />
    </div>
  )
}
