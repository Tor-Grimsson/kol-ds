import { ScreenActivity } from '@kolkrabbi/kol-shell'

const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>

export default function ScreenActivityPreview() {
  return <Phone><ScreenActivity notifications={[{ id: 1, initial: 'E', who: 'someone@example.com', when: '1 Jul', what: 'Made you viewer in Poster, spring', unread: true }]} /></Phone>
}
