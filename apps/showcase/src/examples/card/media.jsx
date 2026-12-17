import { Button, Card } from '@kolkrabbi/kol-component'

export const title = 'Picture'
export const text = 'Put a picture on top with `media`. It runs to the edges.'
export const height = 480

export default function CardMedia() {
  return (
    <Card
      className="w-full max-w-xs"
      media={<img src="/samples/photos/tt-03.jpg" alt="" className="aspect-4/3 w-full object-cover" />}
      title="Opening night"
      description="Friday at eight, in the small room."
      footer={<Button size="md" variant="primary" className="w-full justify-center">Book a seat</Button>}
    />
  )
}
