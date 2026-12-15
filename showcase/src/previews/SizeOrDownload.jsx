import { SizeOrDownload } from '@kolkrabbi/kol-component'

export default function SizeOrDownloadPreview() {
  return <SizeOrDownload href="data:text/plain,kol">2.4 MB</SizeOrDownload>
}

export function examples() {
  return <SizeOrDownload>48 MB</SizeOrDownload>
}
