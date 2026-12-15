import { parse } from 'yaml'

const FM = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/
const split = (raw = '') => {
  const m = FM.exec(raw)
  return m ? { data: parse(m[1]) ?? {}, body: m[2].trim() } : { data: {}, body: raw.trim() }
}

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
