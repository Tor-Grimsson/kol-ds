import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { parseLetters, readKitOptions, readLang, TREATMENTS } from './resume/index.js'
import './resume/kol-resume.css'
import ResumeKit from './ResumeKit.jsx'
import { RESUME, applications, letterOf, pdfName, treatmentPdfName } from './resumeData.js'
import { deadLinks, missingIcelandic, readFaults, unaddressed } from './resumeCheck.js'

const sheetOf = (pathname, search) => {
  const [, , kind, ...rest] = pathname.split('/')
  const slug = decodeURIComponent(rest.join('/'))
  if (kind === 'a') {
    const a = applications().find((x) => x.key === slug)
    return a && { ...a, lang: a.language, letters: letterOf(a), file: pdfName(a) }
  }
  const t = TREATMENTS.find((x) => x.slug === slug)
  if (!t) return null
  const params = new URLSearchParams(search)
  const { pages: parts, role, company } = readKitOptions(params)
  const lang = readLang(params)
  return { treatment: slug, lang, parts, role, company, file: treatmentPdfName(t, { lang, role, company }) }
}

const frames = (n) => new Promise((ok) => { const step = () => (n-- ? requestAnimationFrame(step) : ok()); step() })
async function settled() {
  await frames(2)
  await document.fonts.ready
  await Promise.all([...document.images].map((i) => i.decode().catch(() => {})))
  await document.fonts.ready
  await frames(3)
}

function sizePages() {
  const add = (css) => document.head.append(Object.assign(document.createElement('style'), { textContent: css }))
  add('@media print { html, body { background: #fff !important; color-scheme: light !important } }')
  if (!document.querySelector('.kol-kit-preview')) return add('@page { size: A4 portrait; margin: 14mm }')
  const sheets = [...document.querySelectorAll('.kol-kit-page')]
  if (!sheets.length) return
  const pages = sheets.map((el, i) => {
    el.style.page = `s${i}`
    return `@page s${i} { size: 794px ${Math.ceil(el.getBoundingClientRect().height) + 1}px; margin: 0 }`
  })
  const kit = '.kol-kit-preview[data-kit-mode="continuous"]'
  pages.push(`@media print { ${kit} .kol-kit-page { width: 794px !important; min-height: 1123px !important } ${kit} .kol-kit-page > main { padding: 48px !important } }`)
  add(pages.join('\n'))
}

/**
 * FolioSheet: One resume sheet with nothing around it, the page both ways to a PDF read. When its fonts and pictures are
 * in and the check is done it sets `window.kolSheet = { faults, file }`.
 */
export default function FolioSheet() {
  const { pathname, search } = useLocation()
  const s = sheetOf(pathname, search)
  useEffect(() => {
    if (!s) { window.kolSheet = { faults: ['There is no such sheet.'] }; return }
    let on = true
    const run = async () => {
      document.title = s.file.replace(/\.pdf$/, '')
      await settled()
      sizePages()
      const kind = TREATMENTS.find((t) => t.slug === s.treatment).kind
      const letter = parseLetters(s.letters ?? RESUME.letters)[0]
      const root = document.querySelector('[data-folio-sheet]')
      const written = (root.innerText.match(/https?:\/\/[^\s<>()"”]+/g) ?? []).map((u) => u.replace(/[.,;:!?]+$/, ''))
      const links = [...new Set([...[...root.querySelectorAll('a[href^="http"]')].map((a) => a.href), ...written])]
      const gone = [...document.images].filter((i) => !i.naturalWidth).map((i) => `A picture did not load: ${i.alt || i.src}.`)
      const { BIO } = RESUME.person
      const faults = [
        ...unaddressed({ ...s, kind, letter }),
        ...readFaults({ text: root.innerText, secrets: { birthDate: BIO.birthDate, street: BIO.street ?? RESUME.contact?.contact?.street } }),
        ...(s.lang === 'is' ? missingIcelandic({ kind, parts: s.parts, letter, person: RESUME.person, records: RESUME.records }) : []),
        ...new Set(gone),
        ...(await deadLinks(links)),
      ]
      if (on) window.kolSheet = { faults, file: s.file }
    }
    run().catch((e) => { window.kolSheet = { faults: [`The sheet could not be read: ${e.message}.`] } })
    return () => { on = false }
  }, [])
  return s ? <div data-folio-sheet><ResumeKit treatment={s.treatment} lang={s.lang} parts={s.parts} role={s.role} company={s.company} letters={s.letters} /></div> : null
}
