/* THE RESUME, READ FROM THE LIBRARY (plan-2026-12-09-folio-tickets-and-leftovers 1.2): the documents on the host's Resume
   shelf → kol-resume's ResumeProvider props. Each document says what it is in its frontmatter `resume:`
     bio        the BIO fields, `skills`, `languages`, `contact`, `social`, `portrait`, `copy`; the body is the bio
     timeline   `kind` (work, education, exhibition, press, award…) and `entries`, the rows of that kind
     letter     a cover letter as kol-resume reads it (frontmatter + paragraphs)
     project    a portfolio project as kol-resume reads it
   React-free, so a node check reads the same documents (_local/tmp/228-folio-resume/check.mjs). */
import { parse } from 'yaml'

const FM = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/
const split = (raw = '') => {
  const m = FM.exec(raw)
  return m ? { data: parse(m[1]) ?? {}, body: m[2].trim() } : { data: {}, body: raw.trim() }
}

/* ponytail: letters and projects are ordered by their document key, so one written in /new sorts before the shelf's
   own; an `order` field if he needs a new one placed */
export function resumeOf(docs) {
  const out = { person: { BIO: {}, SKILLS: [], LANGUAGES: [] }, timeline: [], contact: {}, letters: {}, portfolio: {}, portrait: undefined, copy: {} }
  for (const d of docs) {
    const { data, body } = split(d.source)
    if (data.resume === 'bio') {
      const { resume, title, skills = [], languages = [], contact = {}, social = {}, portrait, copy = {}, ...bio } = data
      out.person = { BIO: { ...bio, bio: body }, SKILLS: skills, LANGUAGES: languages }
      Object.assign(out, { contact: { contact, social }, portrait, copy })
    } else if (data.resume === 'timeline') {
      out.timeline.push(...(data.entries ?? []).map((e) => ({ kind: data.kind, ...e })))
    } else if (data.resume === 'letter') out.letters[d.key] = d.source
    else if (data.resume === 'project') out.portfolio[d.key] = d.source
  }
  out.records = { WORK: out.timeline.filter((t) => t.kind === 'work'), EDUCATION: out.timeline.filter((t) => t.kind === 'education') }
  return out
}
