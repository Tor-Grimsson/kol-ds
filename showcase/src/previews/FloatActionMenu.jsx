import { FloatActionMenu } from '@kolkrabbi/kol-shell'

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
