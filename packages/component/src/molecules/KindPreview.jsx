import { Suspense, useEffect, useState } from 'react'
import { AudioTile } from './PlayTile.jsx'
import BackgroundVideo from '../utilities/BackgroundVideo.jsx'
import CodeBlock from './CodeBlock.jsx'
import AssetPlaceholder from '../utilities/AssetPlaceholder.jsx'
import FileIcon from '../atoms/FileIcon.jsx'
import PdfPage, { PdfDocument } from './PdfPage.jsx'
import { kindOf as defaultKindOf, extOf as defaultExtOf, KIND_LABEL } from '../utilities/mediaKinds.js'
import { markdownPreview } from '../utilities/markdownPreview.js'
import { parseFrontmatter, splitFrontmatter } from '@kolkrabbi/kol-markdown'
import DocPage from './DocPage.jsx'
import { credentialsFor } from '../utilities/credentials.js'

/* taxonomy-ok: molecule, nests the DS media atoms + CodeBlock (relative). */

/**
 * KindPreview: A preview for any kind of file. a preview for any kind of file: kol-r2b2's `KindPreview.jsx`,
 * promoted 2026-08-27 (SettingsPanelChromeAndColumnPreview). Before it, anything
 * that was not an image or a video showed a grey box with the word "text".
 * HLS → `BackgroundVideo` (inert: the DS's background-video atom, preview only),
 * video and audio → `AudioTile` (ColumnBrowserMediaFacts
 * 2026-08-27: the square column tile with one play/pause control; no Figure, no
 * border: Figure's border is why kol-r2b2 bypassed it; the overlay
 * player is `MediaPlayer`), markdown → kol-framework's `MarkdownBody`
 * in the `docs` style, handed over by `registerMarkdownPreview` when kol-framework loads, json / yaml / text / code →
 * `CodeBlock` (language by kind or extension): every document on ONE plate,
 * `DocPage` (DocPageAndKindShowcase 2026-08-27: the overlay's A-series page, the
 * column's zoomed frame; markdown's frontmatter rendered above the text from
 * the same fetch), the rest
 * → `FileIcon` (the generic document). Images are the caller's (ColumnBrowser keeps its own
 * `<img>` so it can read the dimensions). Text fetches cap at `textLimit`.
 *
 * @param {object}   o          the object: `{ key, contentType?, displayKey?, segmentCount? }`
 * @param {string}   text       content ALREADY IN HAND: skips the fetch and joins the same render
 *                              path. For a source with no file behind it (a database row). Pass
 *                              `kind` with it: there is no extension to classify by
 * @param {string}   kind       classification override: `markdown` · `json` · `yaml` · `code` ·
 *                              `text` · `image` · `video` · `audio`. Wins over `kindOf(o)`
 * @param {Function} urlOf      (o) => string, the object's public URL (default: `o.url`)
 * @param {string}   poster     a poster URL for HLS (the sibling image)
 * @param {Function} kindOf · extOf   classification seams (defaults: the DS mediaKinds)
 * @param {Object}   kindLabel  kind → label
 * @param {number}   textLimit  bytes of text fetched for a preview (default 200 KB)
 */
const TEXT_LIMIT = 200 * 1024
export const KIND_GLYPH = { audio: 'music-note', video: 'video', image: 'image', code: 'code', json: 'code', yaml: 'code', font: 'type' }
const LANG = {
  js: 'javascript', mjs: 'javascript', cjs: 'javascript', jsx: 'javascript',
  ts: 'typescript', tsx: 'typescript', json: 'json', yaml: 'yaml', yml: 'yaml',
  css: 'css', html: 'html', sh: 'bash', py: 'python', md: 'markdown',
  csv: 'text', tsv: 'text', pgn: 'text', txt: 'text', xml: 'xml',
}

function useTextContent(url, enabled, limit, credentials) {
  const [result, setResult] = useState({ url: null, text: '', error: null, truncated: false })
  useEffect(() => {
    if (!enabled || !url) return undefined
    let cancelled = false
    const controller = new AbortController()
    fetch(url, { signal: controller.signal, credentials: credentialsFor(url, credentials) })
      .then(async (res) => {
        if (!res.ok) throw new Error(`${res.status}`)
        const size = Number(res.headers.get('content-length') || 0)
        const body = await res.text()
        if (cancelled) return
        const truncated = body.length > limit || size > limit
        setResult({ url, text: truncated ? body.slice(0, limit) : body, error: null, truncated })
      })
      .catch((e) => { if (!cancelled && e.name !== 'AbortError') setResult({ url, text: '', error: e.message, truncated: false }) })
    return () => { cancelled = true; controller.abort() }
  }, [url, enabled, limit, credentials])
  return { ...result, loading: enabled && result.url !== url }
}

function useFontFace(src) {
  const [family, setFamily] = useState({ src: null, name: null, failed: false })
  useEffect(() => {
    let live = true
    let h = 0
    for (let i = 0; i < src.length; i += 1) h = (h * 31 + src.charCodeAt(i)) | 0
    const name = `kol-font-preview-${Math.abs(h)}`
    const face = new FontFace(name, `url(${JSON.stringify(src)})`)
    face.load()
      .then((loaded) => { if (!live) return; document.fonts.add(loaded); setFamily({ src, name, failed: false }) })
      .catch(() => { if (live) setFamily({ src, name: null, failed: true }) })
    return () => { live = false; document.fonts.delete(face) }
  }, [src])
  return family.src === src ? family : { name: null, failed: false }
}
function FontSpecimen({ src, fit, fallback }) {
  const { name, failed } = useFontFace(src)
  if (failed) return fallback
  if (!name) return <span className="kol-kind-preview-note">Loading the face…</span>
  const big = fit === 'sheet'
  return (
    <div className={`kol-font-specimen${big ? ' kol-font-specimen--sheet' : ''}`} style={{ fontFamily: `"${name}"` }}>
      <span className="kol-font-specimen-aa">Aa</span>
      <span className="kol-font-specimen-set">ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789</span>
    </div>
  )
}

const PDF_LIMIT = 8 * 1024 * 1024

export default function KindPreview({
  o, text: textProp, kind: kindProp, urlOf = (x) => x.url, poster, kindOf = defaultKindOf,
  extOf = defaultExtOf, kindLabel = KIND_LABEL, textLimit = TEXT_LIMIT,
  credentials,
  fit = 'pane',
  pdfLimit = PDF_LIMIT,
}) {
  const kind = kindProp ?? kindOf(o)
  const url = urlOf(o)
  const ext = extOf(o.key)
  const name = o.displayKey ?? o.key
  const isText = kind === 'text' || kind === 'code' || kind === 'markdown' || kind === 'json' || kind === 'yaml'
  const fetched = useTextContent(url, isText && textProp == null, textLimit, credentials)
  const { loading, text, error, truncated } = textProp != null
    ? { loading: false, error: null, text: String(textProp).slice(0, textLimit), truncated: String(textProp).length > textLimit }
    : fetched

  const icon = (
    <FileIcon ext={ext} glyph={KIND_GLYPH[kind]}
      className={fit === 'thumb' ? 'h-full w-auto' : fit === 'tile' ? 'w-[38%] max-w-[160px]' : fit === 'sheet' ? 'w-[200px] m-16' : 'w-[40%] max-w-[180px] my-6'} />
  )
  if (o.size === 0) return <div className="w-full h-full flex items-center justify-center">{icon}</div>

  if (kind === 'playlist') {
    if (fit === 'sheet') return <BackgroundVideo src={url} poster={poster} className="kol-quicklook-media" />
    if (fit !== 'pane') return <BackgroundVideo src={url} poster={poster} className="w-full h-full object-cover" />
    return (
      <div className="flex flex-col items-center gap-2">
        <BackgroundVideo src={url} poster={poster} className="max-w-full max-h-[70vh] rounded" />
        <span className="kol-kind-preview-note">HLS stream · playback is preview-only, no controls</span>
      </div>
    )
  }
  if (kind === 'video') return <AudioTile media="video" src={url} poster={poster} />
  if (kind === 'audio') return <AudioTile src={url} fallback={icon} />
  if (isText) {
    const picture = (node) => (fit === 'tile' || fit === 'thumb' ? <div inert className="contents">{node}</div> : node)
    if (loading) return <span className="kol-kind-preview-note">Loading…</span>
    if (error) return <span className="kol-kind-preview-note kol-kind-preview-note--error">Couldn’t load: {error}</span>
    if (kind === 'markdown') {
      const meta = parseFrontmatter(text)
      const { body } = splitFrontmatter(text)
      const Body = markdownPreview()
      return picture(
        <DocPage frontmatter={Object.keys(meta).length ? meta : null}>
          {Body ? <Suspense fallback={<span className="kol-kind-preview-note">Loading…</span>}><Body source={body} /></Suspense> : <CodeBlock code={body} language="markdown" filename={name} copy={false} />}
          {truncated && <p className="kol-kind-preview-note">truncated at {textLimit / 1024} KB</p>}
        </DocPage>
      )
    }
    const language = kind === 'json' ? 'json' : kind === 'yaml' ? 'yaml' : LANG[ext] || 'text'
    return picture(
      <DocPage>
        <CodeBlock code={text} language={language} filename={name} copy={false} />
        {truncated && <p className="kol-kind-preview-note">truncated at {textLimit / 1024} KB</p>}
      </DocPage>
    )
  }
  const servableUrl = /^(https?:|data:|blob:|\/)/.test(String(url ?? ''))
  if (ext === 'pdf' && servableUrl && fit !== 'thumb' && (o.size ?? 0) <= pdfLimit) {
    if (fit === 'sheet') return <PdfDocument src={url} fallback={icon} credentials={credentials} />
    return (
      <PdfPage src={url} fallback={icon} credentials={credentials}
        className={fit === 'tile' ? 'w-full h-full object-cover object-top' : 'w-full h-auto rounded'} />
    )
  }
  if (kind === 'font' && servableUrl && fit !== 'thumb') return <FontSpecimen src={url} fit={fit} fallback={icon} />
  if (kind === 'segments') {
    return <AssetPlaceholder category="HLS" name={`${o.segmentCount} segments`} note="STREAM CHUNKS" className="w-[420px] max-w-full" />
  }
  return <div className="w-full h-full flex items-center justify-center">{icon}</div>
}
