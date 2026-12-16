import PreviewCard from './PreviewCard.jsx'
import BlockViewer from './BlockViewer.jsx'

/** PreviewSwitch — a component preview's stage: BlockViewer when the preview exports `frame`, PreviewCard otherwise. */
export default function PreviewSwitch({ entry, ...rest }) {
  if (entry?.frame) return <BlockViewer entry={entry} previewBase="/components/preview" srcDir="previews" cap={rest.cap ?? 'panel'} />
  return <PreviewCard entry={entry} {...rest} />
}
