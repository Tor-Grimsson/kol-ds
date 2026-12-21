import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import ButtonSplit from '../molecules/ButtonSplit.jsx'
import NavRow from '../molecules/NavRow.jsx'
import RailHeader from '../molecules/RailHeader.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import EditorShell from '../utilities/EditorShell.jsx'
import Rail from './Rail.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'

const same = (n) => n

export default function TunerScreenChrome({
  name, failed = false, savedAgo = null, formMenuRef, formMenuOpen = false, onFormMenu,
  left = true, right = true, onHideLeft, tab, tabs, onTab,
  source = null, onReplace, onLibrary, rolls, panels, board,
  rightHeader = same, wrapLeft = same, wrapRight = same, children,
}) {
  const header = (
    <RailHeader docked size="sm"
      title={(
        <span ref={formMenuRef} className="-my-px -ml-1.5 flex min-w-0 max-w-[calc(100%+0.375rem)]">
          <ButtonSplit variant="ghost" menuLabel="Form menu" aria-expanded={formMenuOpen}
            onClick={onFormMenu} onMenu={onFormMenu}
            className={`min-w-0 [&>button]:px-[5px]! [&>button:first-child]:min-w-0 ${formMenuOpen ? 'is-open' : ''}`}>
            <span className="truncate">{name}</span>
          </ButtonSplit>
        </span>
      )}
      subtitle={<span role="status" className="flex items-center gap-1">{failed ? 'Not saved' : savedAgo != null ? <><IconLoader name="check" size={14} />Saved {savedAgo}</> : 'Not saved yet'}</span>}
      actions={<Tooltip label="Hide the left rail" shortcut="[" triggerClassName="mt-1 mr-2 inline-flex"><Button iconOnly="panel-left" aria-label="Hide the left rail" onClick={onHideLeft} iconSize={16} /></Tooltip>} />
  )
  const action = (icon, label, onClick) => <Button iconOnly={icon} aria-label={label} onClick={onClick} className="size-4!" />

  return (
    <div className="h-full overflow-hidden" data-tuner-screen>
      {children}
      <EditorShell docked
        left={left && wrapLeft(
          <Rail mode="docked" side="left" aria-label="Form" header={header}>
            {tab === 'generate'
              ? rolls
              : tab != null && (
                <LabeledControlSection variant="editor" label="Source" end={action('upload', 'Replace…', onReplace)}>
                  {source
                    ? <nav className="-mx-1.5 flex flex-col"><NavRow size="xs" label={source.name} onClick={onReplace} data-tune-source /></nav>
                    : <p className="kol-ui-help text-oq-64" data-tune-source-none>Choose a logo: an SVG or a black and white image</p>}
                  <nav className="-mx-1.5 flex flex-col"><NavRow size="xs" label="From the library…" onClick={onLibrary} data-tune-library /></nav>
                </LabeledControlSection>
              )}
          </Rail>,
        )}
        right={right && wrapRight(
          <Rail mode="docked" side="right" aria-label="Tuner" header={rightHeader(<TabsRow variant="track" size="md" tabs={tabs} value={tab} onChange={onTab} className="bg-transparent!" />)}>
            {panels}
          </Rail>,
        )}>
        <div className="relative h-full" data-tuner-stage>
          {board}
        </div>
      </EditorShell>
    </div>
  )
}
