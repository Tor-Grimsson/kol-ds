import { Text } from '@kolkrabbi/kol-component'

export const title = 'Ink'
export const text = 'Set `ink` for how strong the words are. Leave it out to take the color around them.'

export default function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      {['emphasis', 'scream', 'strong', 'body', 'meta', 'quiet'].map((ink) => <Text key={ink} variant="body" ink={ink}>{ink}</Text>)}
    </div>
  )
}
