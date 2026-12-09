import { ScreenActivity } from '@kolkrabbi/kol-shell'

/* a 428 by 926 phone: a transformed box holds what is fixed in it */
const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>

/* kol-fxr's Activity tab (plan-2026-12-08-ds-owns-the-ui 3.2): the filter, the rule, a notification */
export default function ScreenActivityPreview() {
  return <Phone><ScreenActivity notifications={[{ id: 1, initial: 'E', who: 'someone@example.com', when: '1 Jul', what: 'Made you viewer in Poster, spring', unread: true }]} /></Phone>
}
