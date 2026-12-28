import { useEffect, useRef, useState } from 'react'
import { IconFrame, Tooltip } from '@kolkrabbi/kol-component'
import { useTheme } from '@kolkrabbi/kol-framework/src/theme.js'
import FileFormats from './FileFormats.jsx'

function ThemeChip() {
  const { theme, cycle } = useTheme()
  const dark = theme === 'dark'
  return (
    <Tooltip label={dark ? 'Switch to light' : 'Switch to dark'}>
      <IconFrame name="mode-toggle-01" variant="primary" size="sm" onClick={cycle} aria-label={dark ? 'Switch to light' : 'Switch to dark'} />
    </Tooltip>
  )
}

export function useMediaTool({ client, media }) {
  const [formatsOpen, setFormatsOpen] = useState(false)

  const clear = useRef(media.clearChanges)
  clear.current = media.clearChanges
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'R' || e.metaKey || e.ctrlKey || e.altKey) return
      const el = e.target
      if (el?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName ?? '')) return
      e.preventDefault()
      clear.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const settingsFooter = (
    <>
      <ThemeChip />
      <Tooltip label="Clear changes: the fixture's files go back to the seed">
        <IconFrame name="folder" variant="primary" size="sm" onClick={media.clearChanges} aria-label="Clear changes" />
      </Tooltip>
      <Tooltip label="File formats">
        <IconFrame name="grid" variant="primary" size="sm" onClick={() => setFormatsOpen(true)} aria-label="File formats" />
      </Tooltip>
    </>
  )

  return {
    props: { keys: true, onKinds: () => setFormatsOpen((v) => !v), settingsFooter },
    overlay: <FileFormats open={formatsOpen} onClose={() => setFormatsOpen(false)} client={client} buckets={media.buckets} />,
    themeChip: <ThemeChip />,
  }
}

export { SHORTCUTS as TOOL_SHORTCUTS } from './shortcuts.js'
