import { IconLoader } from '@kolkrabbi/kol-icons'

export const title = 'Solid'
export const text = 'Filled, for the icons that have a filled version. A filled star takes `--kol-status-starred`.'

export default function IconLoaderSolid() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <IconLoader name="star" size={24} />
      <IconLoader name="star" size={24} variant="solid" className="text-(--kol-status-starred)" />
      <IconLoader name="folder" size={24} />
      <IconLoader name="folder" size={24} variant="solid" />
    </div>
  )
}
