import { ActionButton, ContentRow } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

export const stage = 'lg'

const S = {
  kicker: 'Field notes',
  title: 'Kolkrabbi Identity',
  body: 'Why two ways to say one thing diverge.',
  date: '15 Aug 2026',
  size: '2.4 MB',
}

export const variants = ['default', 'catalog', 'article', 'work', 'typeface']
export const states = ['specimen', 'tone', 'long title']

const glyph = <div className="flex h-full w-full items-center justify-center bg-white text-black"><IconLoader name="layout" size={20} /></div>

export default function ContentRowPreview({ variant = 'default', state = 'specimen' }) {
  if (state === 'tone') return (
    <div className="flex w-full max-w-[40rem] flex-col gap-4">
      <ContentRow variant="default" tone="primary" onClick={() => {}} title={S.title} date={S.date} size={S.size} />
    </div>
  )
  if (state === 'long title') return (
    <div className="flex w-full max-w-[40rem] flex-col">
      <ContentRow variant="default" title="Morph W 1791484577796 - a name far longer than the row it sits in, and then some" date={S.date} size={S.size}
        actions={<div className="flex h-full flex-col justify-between"><ActionButton chrome="inline" size="xs" icon="settings" label="Settings" onAction={() => {}} /><ActionButton chrome="inline" size="xs" icon="trash" label="Delete" onAction={() => {}} /></div>} />
    </div>
  )
  const col = 'flex w-full max-w-[40rem] flex-col'
  if (variant === 'catalog') return <div className={col}><ContentRow variant="catalog" title={S.title} detail={S.body} media={glyph} /></div>
  if (variant === 'article') return <div className={col}><ContentRow variant="article" thumb={120} ratio="16 / 9" title={S.title} kicker={S.kicker} body={S.body} date={S.date} size={S.size} /></div>
  if (variant === 'work') return <div className={col}><ContentRow variant="work" title={S.title} body={S.body} meta={S.date} tags={['branding', 'editorial']} /></div>
  if (variant === 'typeface') return <div className={col}><ContentRow variant="typeface" thumb={0} title={S.title} body={S.body} date={S.date} /></div>
  return <div className={col}><ContentRow variant="default" title={S.title} date={S.date} size={S.size} /></div>
}

export function examples({ state = 'specimen' }) {
  if (state !== 'tone') return null
  return (
    <div className="flex w-full max-w-[40rem] flex-col gap-4">
      <ContentRow variant="default" tone="sunken" onClick={() => {}} title={S.title} date={S.date} size={S.size} />
    </div>
  )
}
