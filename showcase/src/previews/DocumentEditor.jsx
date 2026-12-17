import { useState } from 'react'
import KOL_DS_FAVICON from '@kolkrabbi/kol-identity/svg/kol-ds/kol-ds-favicon.svg?url'
import { Button, DocumentEditor } from '@kolkrabbi/kol-component'

export const stage = 'hug'

const SEED = `---
title: Field notes
date: 2026-09-26
tags: [notes, studio]
---

# Field notes

The **row** is the unit; the *column* is the path.

- one
- two
`
const ASSETS = [{ key: 'img/logo.svg', name: 'logo.svg', url: KOL_DS_FAVICON, contentType: 'image/svg+xml' }]

export default function DocumentEditorPreview() {
  const [text, setText] = useState(SEED)
  const [open, setOpen] = useState(null)
  const [log, setLog] = useState('—')
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex gap-2">
        <Button size="xs" iconLeft="edit" onClick={() => setOpen('edit')}>Edit field-notes.md</Button>
      </div>
      <span className="kol-helper-10 text-meta">last: {log}</span>
      {open === 'edit' && (
        <DocumentEditor name="field-notes.md" kind="markdown" text={text} draft={{ bucket: 'preview', key: 'field-notes.md' }} assets={ASSETS}
          onSave={async (t) => { setText(t); setLog('saved field-notes.md') }} onClose={() => setOpen(null)} />
      )}
    </div>
  )
}

export function examples() {
  const [open, setOpen] = useState(null)
  const [log, setLog] = useState('—')
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex gap-2">
        <Button size="xs" iconLeft="plus" onClick={() => setOpen('new')}>New document</Button>
      </div>
      <span className="kol-helper-10 text-meta">last: {log}</span>
      {open === 'new' && (
        <DocumentEditor mode="new" folder="notes/" onCreate={async ({ name }) => { setLog(`created notes/${name}`); setOpen(null) }} onClose={() => setOpen(null)} />
      )}
    </div>
  )
}
