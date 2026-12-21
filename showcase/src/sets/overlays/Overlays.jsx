import { useState } from 'react'
import { Button, FullscreenOverlay, LabeledControl, LabeledControlSection, ModalDialog, ModalProvider, QuickLookFrame, SettingsPanel, shortcutInScope, useModal } from '@kolkrabbi/kol-component'
import CommandModes, { KEYMAP } from './CommandModes.jsx'
import Specimen from './Specimen.jsx'
import SignIn from './SignIn.jsx'

function Group({ title, ships, children }) {
  return <Specimen title={title} ships={ships}>{children}</Specimen>
}

const SHOTS = ['tt-01', 'tt-02', 'tt-03', 'tt-06', 'tt-07'].map((n) => ({ url: `/samples/photos/${n}.jpg`, kind: 'image', alt: n }))

const Open = ({ onClick, children }) => <Button variant="primary" size="xs" onClick={onClick}>{children}</Button>

function Dialogs() {
  const { prompt, confirm, alert } = useModal()
  const [dialog, setDialog] = useState(null)
  return (
    <>
      {['bordered', 'lift'].map((variant) => (
        <Group key={variant} title={`Modal · ${variant}`} ships={`kol-component · useModal · Dialog — variant="${variant}"`}>
          <Open onClick={() => prompt('Name this frame:', 'Untitled', { variant })}>prompt</Open>
          <Open onClick={() => confirm('Discard unsaved changes?', { variant })}>confirm</Open>
          <Open onClick={() => confirm('Web-optimise raster images?', { okLabel: 'Upload', variant, options: [{ id: 'optimise', label: 'Optimise', hint: '≤2560 px, ≤500 KB', defaultValue: true }, { id: 'keepOriginals', label: 'Keep originals', defaultValue: true }] })}>confirm + options</Open>
          <Open onClick={() => alert('Upload failed: quota exceeded', { variant })}>alert</Open>
          <Open onClick={() => setDialog(variant)}>Dialog</Open>
        </Group>
      ))}
      <ModalDialog open={dialog != null} onClose={() => setDialog(null)} title="Filter by browser" variant={dialog ?? 'lift'}>
        <div className="flex flex-col gap-4 p-6">
          <div className="flex gap-2"><Button variant="primary" size="xs" onClick={() => setDialog(null)}>Apply filter</Button><Button variant="ghost" size="xs" onClick={() => setDialog(null)}>Cancel</Button></div>
        </div>
      </ModalDialog>
    </>
  )
}

export default function Overlays() {
  const [open, setOpen] = useState(null)
  const [shot, setShot] = useState(0)
  const close = () => setOpen(null)
  const shortcutsRail = KEYMAP.filter((sec) => shortcutInScope(sec, '/rack')).map((sec) => (
    <LabeledControlSection key={sec.section} label={sec.section} divided rowGap={1}>
      {sec.items.map((it) => (
        <LabeledControl key={it.label + it.combo} label={it.label} text align="end">
          <span className="kol-mono-12 text-fg-80">{it.combo}</span>
        </LabeledControl>
      ))}
    </LabeledControlSection>
  ))

  return (
    <ModalProvider>
      <div>
        <CommandModes Group={Group} Open={Open} />

        <Dialogs />

        <Group title="SettingsPanel" ships="kol-component · SettingsPanel">
          <Open onClick={() => setOpen('rail')}>rail</Open>
          <Open onClick={() => setOpen('overlay')}>overlay</Open>
        </Group>

        <SignIn Group={Group} />

        <Group title="Quick Look" ships="kol-component · QuickLookFrame">
          <Open onClick={() => { setShot(0); setOpen('quicklook') }}>quick look</Open>
        </Group>
      </div>

      {(open === 'rail' || open === 'overlay') && (
        <SettingsPanel open variant={open} title="Shortcuts" onClose={close}>{shortcutsRail}</SettingsPanel>
      )}
      {open === 'quicklook' && (
        <FullscreenOverlay open onClose={close} closeButton={false} scrim>
          <QuickLookFrame
            title={`${SHOTS[shot].alt}.jpg`}
            onClose={close}
            nav={{ index: shot, total: SHOTS.length, onPrev: () => setShot((i) => (i + SHOTS.length - 1) % SHOTS.length), onNext: () => setShot((i) => (i + 1) % SHOTS.length) }}
          >
            <img src={SHOTS[shot].url} alt={SHOTS[shot].alt} className="kol-quicklook-media" />
          </QuickLookFrame>
        </FullscreenOverlay>
      )}
    </ModalProvider>
  )
}
