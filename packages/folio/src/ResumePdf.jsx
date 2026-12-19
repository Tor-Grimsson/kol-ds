import { useState } from 'react'
import { useHref } from 'react-router-dom'
import { Button } from '@kolkrabbi/kol-component'
import { client } from './client.js'

async function download(path, name) {
  const r = await client().pdf({ path, name })
  if (!(r instanceof Blob)) return { faults: r?.faults?.length ? r.faults : ['The PDF failed.'] }
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(r), download: name })
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 60000)
  return { faults: [], made: name, blob: r }
}

function printWindow(path, name) {
  return new Promise((done) => {
    document.querySelector('iframe[data-sheet]')?.remove()
    const f = Object.assign(document.createElement('iframe'), { src: path, title: name })
    f.dataset.sheet = ''
    f.tabIndex = -1
    f.setAttribute('aria-hidden', 'true')
    Object.assign(f.style, { position: 'fixed', left: '-9999px', top: '0', width: '1200px', height: '1600px', border: '0' })
    const until = Date.now() + 30000
    const look = () => {
      const s = f.contentWindow?.kolSheet
      if (!s && Date.now() < until) return setTimeout(look, 200)
      if (!s) return done({ faults: ['The sheet did not load.'] })
      if (s.faults.length) return done(s)
      const title = document.title
      document.title = name.replace(/\.pdf$/, '')
      f.contentWindow.print()
      setTimeout(() => { document.title = title }, 1000)
      done({ faults: [], made: name })
    }
    document.body.append(f)
    look()
  })
}

/**
 * ResumePdf — The PDF button, and the check's faults under the toolbar when it stops the PDF.
 *
 * @param {string}   sheet     the bare sheet's address in Folio, `/sheet/t/<treatment>?…` or `/sheet/a/<application>`
 * @param {string}   name      the PDF's file name
 * @param {Function} [onMade]  `({ name, blob })` once a file is made
 */
export default function ResumePdf({ sheet, name, onMade }) {
  const href = useHref(sheet)
  const [busy, setBusy] = useState(false)
  const [faults, setFaults] = useState([])
  const run = async () => {
    setBusy(true); setFaults([])
    const r = await (client()?.pdf ? download(href, name) : printWindow(href, name)).catch((e) => ({ faults: [String(e?.message || e)] }))
    setBusy(false); setFaults(r.faults)
    if (r.made) onMade?.({ name: r.made, blob: r.blob })
  }
  return (
    <>
      <Button size="xs" disabled={busy} onClick={run}>{busy ? 'Making the PDF' : 'PDF'}</Button>
      {faults.length > 0 && (
        <ul role="alert" className="order-last basis-full flex flex-col gap-1 pt-2">
          {faults.map((f) => <li key={f} className="kol-sans-body-03 text-emphasis">{f}</li>)}
        </ul>
      )}
    </>
  )
}
