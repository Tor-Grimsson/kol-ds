import { Breadcrumb, FolderCount } from '@kolkrabbi/kol-component'

export const title = 'FolderCount'
export const text = 'Under the path, two lines about the place: what is here, then the whole of where you are.'

export default function BreadcrumbFolderCount() {
  return (
    <div className="flex flex-col gap-2">
      <Breadcrumb size="md" chevron items={[{ label: 'Media', onPress: () => {} }, { label: 'Portraits', onPress: () => {} }, '05-portraits-outdoor']} />
      <FolderCount folders={1} files={1} bytes={49766} scope={{ label: 'in 05-portraits-outdoor', files: 447, bytes: 78590000 }} />
    </div>
  )
}
