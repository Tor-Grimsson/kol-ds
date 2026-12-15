import { ScreenLogIn } from '@kolkrabbi/kol-shell'

const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>

export default function ScreenLogInPreview() {
  return <Phone><ScreenLogIn lines={['An app that does one thing well,', 'on a phone and a desk.']} onClose={() => {}} onSignIn={() => {}} onSignUp={() => {}} /></Phone>
}
