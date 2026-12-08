import { Button, SectionText, Tag } from '@kolkrabbi/kol-component'

/* The ruled text block every section composes: label · headline · body ·
 * actions, each opt-in. `align` centres the block. The header LEVELS (2026-10-22 — PageHeader folded in):
 * page · app · section · content · document, each a role set an explicit prop still overrides. */
export const variants = ['block', 'centred', 'page', 'app', 'section', 'content', 'document', 'pageHeader', 'inline']
export const stage = 'full'

const LEVEL = {
  page: { eyebrow: 'Library', headline: 'Use cases', body: 'The hero masthead of a page.' },
  app: { headline: 'Dev', body: 'Experiments and reference, not the app' },
  section: { eyebrow: 'Section', headline: 'One header, four levels', body: 'A section of a page.' },
  content: { eyebrow: 'Home', headline: 'Grid — catalog', body: 'What Home renders today: thumb · no thumb · long name.' },
  document: { headline: 'Lab', body: 'The Atlas identity lab: the generators, and the type and colour pages made from them. Each entry opens on its first view; the dropdown in the bar switches between its views.' },
}

export default function SectionTextPreview({ variant = 'block' }) {
  /* pageHeader (kolbox's BrowserTitleRow, a plain prop since plan-2026-11-29-one-set-fold W5) */
  /* inline (apps/folio's numbered section head, plan-2026-12-06-folio-home W1.1): eyebrow, headline and meta on one baseline */
  if (variant === 'inline') return <SectionText inline eyebrow="03" headline="All books" meta="48 books" />
  if (variant === 'pageHeader') return <div className="w-full"><SectionText pageHeader headline="Drafts" actions={<Button>New file</Button>} /></div>
  if (LEVEL[variant]) return (
    <div className="flex w-full flex-col">
      <SectionText variant={variant} {...LEVEL[variant]} />
      {variant === 'content' && <div className="h-40 w-full rounded bg-fg-04" />}
    </div>
  )
  return (
    <div className="mx-auto w-full max-w-[28rem]">
      <SectionText
        align={variant === 'centred' ? 'center' : 'start'}
        label="THE STUDIO"
        headline="One text block, every section"
        headlineSize="heading-02"
        body="Label, headline, body and actions — pass the ones the section needs and nothing else renders. Type is picked by role, never threaded in as a class."
        actions={
          <>
            <Button size="sm">Read more</Button>
            <Tag hash={false}>design-system</Tag>
          </>
        }
      />
    </div>
  )
}
