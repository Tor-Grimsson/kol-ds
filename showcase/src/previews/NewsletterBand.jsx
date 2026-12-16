import { NewsletterBand } from '@kolkrabbi/kol-component'

export const frame = 420

export const stage = 'full'

export default function NewsletterBandPreview() {
  const subscribe = (email) =>
    new Promise((resolve, reject) =>
      setTimeout(() => (email.startsWith('fail') ? reject(new Error('preview rejection')) : resolve()), 600)
    )

  return (
    <NewsletterBand
      title="Subscribe to the newsletter"
      description="Get updates on new typefaces, design resources, and selected work."
      placeholder="Your mail address"
      submitLabel="Subscribe"
      onSubmit={subscribe}
    />
  )
}
