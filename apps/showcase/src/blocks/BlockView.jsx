import { useParams } from 'react-router-dom'
import { blockAt } from './blocks.js'

/** One block alone on the page, for the preview's frame. */
export default function BlockView() {
  const Block = blockAt(useParams().slug)
  return <div className="min-h-screen bg-[var(--kol-surface-primary)] text-emphasis">{Block && <Block />}</div>
}
