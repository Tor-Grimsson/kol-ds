import { IconLoader } from '@kolkrabbi/kol-icons'

export const stage = 'hug'

export const sizes = ['md', 'sm', 'lg']
const PX = { sm: 16, md: 20, lg: 24 }

export default function IconLoaderPreview({ size = 'md' }) {
  return <IconLoader name="folder" size={PX[size]} />
}
