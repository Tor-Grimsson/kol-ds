import { ActionButton, CloseButton, CopyButton } from '@kolkrabbi/kol-component'

export const title = 'With a tick'
export const text = 'An icon button that shows it worked: its icon turns into a tick for a moment. With `toggle` it stays on until it is pressed again. CopyButton copies `text` to the clipboard, and CloseButton is the x that closes a window, a Rail or a tab.'

export default function ButtonWithATick() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <ActionButton size="md" icon="download" confirmIcon="check" label="Download" confirmLabel="Downloaded" />
      <ActionButton size="md" toggle icon="star" confirmIcon="star-solid" label="Star" confirmLabel="Starred" />
      <CopyButton size="md" text="pnpm add @kolkrabbi/kol-component" />
      <CloseButton size="md" onClick={() => {}} />
    </div>
  )
}
