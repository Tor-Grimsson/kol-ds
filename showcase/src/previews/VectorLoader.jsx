import { VectorLoader } from '@kolkrabbi/kol-component'
import logomark from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-logomark.svg?url'
import wordmark from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-wordmark.svg?url'

/* any SVG by URL, inlined in currentColor — here the brand's wordmark straight from the identity set's path export */
export default function VectorLoaderPreview() {
  return (
    <div className="flex items-center gap-6">
      <VectorLoader src={logomark} size={20} />
      <VectorLoader src={logomark} size={32} />
      <VectorLoader src={logomark} size={48} />
      <VectorLoader src={wordmark} size={48} className="w-auto" />
    </div>
  )
}
