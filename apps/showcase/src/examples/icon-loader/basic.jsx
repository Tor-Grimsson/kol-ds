import { IconLoader } from '@kolkrabbi/kol-icons'

const ICONS = ['folder', 'image', 'search', 'copy', 'trash', 'gear']

export default function IconLoaderBasic() {
  return (
    <div className="flex items-center gap-4 text-oq-80">
      {ICONS.map((name) => <IconLoader key={name} name={name} size={20} />)}
      <IconLoader name="star" variant="solid" size={20} className="text-(--kol-status-starred)" />
    </div>
  )
}
