import api from './api.md?raw'
import notes from './notes.md?raw'
import options from './options.md?raw'
import quickstart from './quickstart.md?raw'
import recipes from './recipes.md?raw'

/** The text both pages carry, by section. A section only one of them has is written on that page. */
export const REFERENCE = { quickstart, api, options, recipes, notes }

/** Sections as one markdown text: `[[name, text], …]`, `mark` in front of each heading. */
export const sectionsText = (sections, mark = '') => sections.map(([name, text]) => `## ${mark}${name}\n\n${text.trim()}`).join('\n\n')

export const tocOf = (sections) => sections.map(([name]) => ({ id: name, label: name }))
