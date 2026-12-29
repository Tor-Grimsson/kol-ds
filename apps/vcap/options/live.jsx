import { useEffect, useRef, useState } from 'react'
import { Button, Input, SettingsSections, Table } from '@kolkrabbi/kol-component'
import { DEFAULT_CONFIG, STORAGE_KEYS } from '../extension/lib/config.js'

const loadDefaults = async () => ({ ...DEFAULT_CONFIG, ...(await chrome.storage.local.get(STORAGE_KEYS.DEFAULTS))[STORAGE_KEYS.DEFAULTS] })
const saveDefaults = (cfg) => chrome.storage.local.set({ [STORAGE_KEYS.DEFAULTS]: cfg })
const formOf = ({ scale, format, margin, scrollIntoView }) => ({ scale: String(scale), format, margin: String(margin), scrollIntoView })

export function Defaults() {
  const [form, setForm] = useState(() => formOf(DEFAULT_CONFIG))
  const [status, setStatus] = useState('')
  const timer = useRef(null)
  useEffect(() => {
    loadDefaults().then((cfg) => setForm(formOf(cfg)))
    return () => clearTimeout(timer.current)
  }, [])
  const set = (key) => (value) => setForm((was) => ({ ...was, [key]: value }))
  const say = (text) => {
    setStatus(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(''), 1400)
  }
  const save = async (e) => {
    e.preventDefault()
    await saveDefaults({ ...(await loadDefaults()), ...form, scale: parseFloat(form.scale), margin: parseInt(form.margin, 10) || 0 })
    say('saved')
  }
  const reset = async () => {
    await saveDefaults(DEFAULT_CONFIG)
    setForm(formOf(DEFAULT_CONFIG))
    say('reset to defaults')
  }
  return (
    <form onSubmit={save} className="flex w-full max-w-(--kol-rail-w-app) flex-col gap-4">
      <SettingsSections sections={[{ rows: [
        { label: 'scale', type: 'choice', options: ['0.5', '1', '2'], value: form.scale, onChange: set('scale') },
        { label: 'format', type: 'choice', options: ['auto', 'mp4', 'webm'], value: form.format, onChange: set('format') },
        { label: 'margin', align: 'fill', render: () => <Input type="number" min={0} step={1} width="100%" aria-label="margin" value={form.margin} onChange={(e) => set('margin')(e.target.value)} /> },
        { label: 'scrollIntoView', type: 'switch', on: form.scrollIntoView, onChange: set('scrollIntoView') },
      ] }]} />
      <div className="flex items-center gap-2">
        <Button type="submit" variant="accent">save</Button>
        <Button onClick={reset}>reset</Button>
        <span role="status" className="kol-ui-help text-oq-64">{status}</span>
      </div>
    </form>
  )
}

export function Hotkey() {
  const [binding, setBinding] = useState({ text: 'unknown' })
  useEffect(() => {
    chrome.commands.getAll().then(
      (commands) => {
        const keys = commands.find((c) => c.name === 'toggle-recording')?.shortcut
        setBinding(keys ? { keys } : { text: 'not set' })
      },
      () => setBinding({ text: 'unavailable' }),
    )
  }, [])
  return (
    <>
      <div className="mb-4 w-full max-w-(--kol-rail-w-app)">
        <SettingsSections sections={[{ rows: [{ label: 'current binding:', ...(binding.keys ? { type: 'key', value: binding.keys } : { value: binding.text }) }] }]} />
      </div>
      <p>rebinding lives in chrome's native shortcut manager — it's authoritative, so vcap doesn't try to reimplement it.</p>
      <Button className="self-start" onClick={() => chrome.tabs.create({ url: 'chrome://extensions/shortcuts' })}>open chrome://extensions/shortcuts →</Button>
    </>
  )
}

const CODECS = [['mp4 / h264', 'mp4H264'], ['webm / vp9', 'webmVp9'], ['webm / vp8', 'webmVp8'], ['webm alpha (transparent)', 'webmAlpha']]

export function Capabilities() {
  const [probe, setProbe] = useState({ text: 'probing…' })
  useEffect(() => {
    chrome.runtime.sendMessage({ type: 'GET_CAPABILITIES' }).then(
      (caps) => setProbe({ data: caps?.data || caps || {} }),
      (err) => setProbe({ text: `probe failed: ${err?.message || err}` }),
    )
  }, [])
  if (!probe.data) return <p>{probe.text}</p>
  return (
    <div className="w-full max-w-(--kol-rail-w-app)">
      <SettingsSections labelWidth="auto" sections={[{ rows: CODECS.map(([label, key]) => ({ label, value: probe.data[key] ? 'supported' : 'not supported' })) }]} />
    </div>
  )
}

const pad = (n) => String(n).padStart(2, '0')
const stampOf = (ms) => {
  const d = new Date(ms)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}
const lengthOf = (ms) => {
  if (!ms || !Number.isFinite(ms)) return '—'
  const s = ms / 1000
  if (s < 60) return `${s.toFixed(1)}s`
  const m = Math.floor(s / 60)
  return `${m}m ${Math.round(s - m * 60)}s`
}
const RECORDING = ['at', 'filename', 'selector', 'ext', 'length'].map((accessor) => ({ accessor, header: '', wrap: accessor === 'filename' }))
const rowOf = (entry, id) => ({
  id,
  at: stampOf(entry.at),
  filename: entry.filename,
  selector: entry.config?.selector || '(viewport)',
  ext: entry.mimeType?.includes('mp4') ? 'mp4' : 'webm',
  length: lengthOf(entry.durationMs),
})

export function History() {
  const [list, setList] = useState(null)
  useEffect(() => {
    const read = async () => setList((await chrome.storage.local.get(STORAGE_KEYS.HISTORY))[STORAGE_KEYS.HISTORY] || [])
    const onChanged = (changes, area) => { if (area === 'local' && changes[STORAGE_KEYS.HISTORY]) read() }
    read()
    chrome.storage.onChanged.addListener(onChanged)
    return () => chrome.storage.onChanged.removeListener(onChanged)
  }, [])
  return (
    <>
      {list ? <Table variant="simple" width="column" caption="history" columns={RECORDING} rows={list.map(rowOf)} empty="no recordings yet. after your first vcap.start(), entries appear here." /> : <p>loading…</p>}
      <Button className="mt-4 self-start" onClick={() => chrome.storage.local.set({ [STORAGE_KEYS.HISTORY]: [] })}>clear</Button>
    </>
  )
}
