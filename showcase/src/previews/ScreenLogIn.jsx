import { ScreenLogIn } from '@kolkrabbi/kol-shell'

/* a 428 by 926 phone: a transformed box holds what is fixed in it */
const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>

/* kol-fxr's Log in on a phone (plan-2026-12-08-ds-owns-the-ui 3.2): the picture, the app's words, sign in and sign up */
export default function ScreenLogInPreview() {
  return <Phone><ScreenLogIn lines={['An app that does one thing well,', 'on a phone and a desk.']} onClose={() => {}} onSignIn={() => {}} onSignUp={() => {}} /></Phone>
}
