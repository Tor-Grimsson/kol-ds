import { SectionNewsletter } from '@kolkrabbi/kol-component'

export const frame = 460

export const stage = 'full'

export default function SectionNewsletterPreview() {
  const subscribe = (email) =>
    new Promise((resolve, reject) =>
      setTimeout(() => (email.startsWith('fail') ? reject(new Error('preview rejection')) : resolve()), 600)
    )

  return (
    <SectionNewsletter
      label="NEWSLETTER"
      headline="Subscribe to the newsletter"
      body="Get updates on new typefaces, design resources, and selected work."
      placeholder="Your mail address"
      submitLabel="Subscribe"
      onSubmit={subscribe}
    />
  )
}
