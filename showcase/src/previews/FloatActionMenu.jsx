import { FloatActionMenu } from '@kolkrabbi/kol-shell'

/* the masthead's round button: press it for its sheet, which opens to the left */
export default function FloatActionMenuPreview() {
  return (
    <div className="flex min-h-[220px] w-full items-start justify-center">
      <FloatActionMenu actions={[
        { label: 'New File', icon: 'plus', onPress: () => {} },
        { label: 'Sign in', icon: 'user', onPress: () => {} },
        { label: 'Settings', icon: 'nav-settings', onPress: () => {} },
      ]} />
    </div>
  )
}
