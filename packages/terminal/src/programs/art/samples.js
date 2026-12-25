import { OCTOPUS } from '../../art/octopus.js'

const E = (codes) => `\x1b[${codes}m`
const R = E(0)
const fg256 = (n) => E(`38;5;${n}`)
const fgRgb = (r, g, b) => E(`38;2;${r};${g};${b}`)
const bgRgb = (r, g, b) => E(`48;2;${r};${g};${b}`)

const P = fg256(135), L = fg256(183), W = E('1;97'), T = fg256(98)
const kolkrabbi = [
  `        ${L}▄▄${P}████${L}▄▄${R}`,
  `      ${P}▄██████████▄${R}`,
  `     ${P}███${W}${E('45')}◉${R}${P}████${W}${E('45')}◉${R}${P}███${R}`,
  `      ${P}▀██████████▀${R}`,
  `      ${T}▐▌ ▐▌ ▐▌ ▐▌ ▐▌${R}`,
  `     ${T}▐▌ ▐▌  ▐▌  ▐▌ ▐▌${R}`,
  `    ${T}▝▘  ▝▘ ▝▘  ▝▘  ▝▘${R}`,
  '',
  `    ${E('1;95')}K O L K R A B B I${R}`,
  `    ${E('90')}octopus, in Icelandic${R}`,
].join('\n') + '\n'

const swatches = (from) => Array.from({ length: 8 }, (_, i) => `${E(from + i)}   ${R}`).join('')
const greys = Array.from({ length: 24 }, (_, i) => `${E(`48;5;${232 + i}`)} ${R}`).join('')
const sweep = Array.from({ length: 24 }, (_, i) => {
  const t = i / 23
  return `${bgRgb(Math.round(255 * (1 - t)), Math.round(80 + 120 * Math.sin(Math.PI * t)), Math.round(255 * t))} ${R}`
}).join('')
const testcard = [
  `${E(1)}test card${R}`,
  `${swatches(40)}  ${E(90)}40-47${R}`,
  `${swatches(100)}  ${E(90)}100-107${R}`,
  `${E(31)}red ${E(32)}green ${E(33)}yellow ${E(34)}blue ${E(35)}magenta ${E(36)}cyan${R}`,
  `${E('1;31')}red ${E('1;32')}green ${E('1;33')}yellow ${E('1;34')}blue ${E('1;35')}magenta ${E('1;36')}cyan${R}`,
  `${greys}  ${E(90)}256 greys${R}`,
  `${sweep}  ${E(90)}true colour${R}`,
].join('\n') + '\n'

const sky = (row, chars) => [...chars].map((ch, i) => {
  const t = i / (chars.length - 1)
  const g = Math.round(150 + 105 * Math.sin(Math.PI * (t + row * 0.15)))
  return ch === ' ' ? `${R} ` : `${fgRgb(Math.round(40 + 120 * t), Math.max(0, g), Math.round(140 + 80 * (1 - t)))}${ch}`
}).join('') + R
const aurora = [
  sky(0, '   ░░▒▒▓▓▒▒░░          ░░▒▒░░        '),
  sky(1, ' ░▒▓▓██▓▓▒░░   ░░▒▒▓▓▓▒▒░░  ░░▒▒░    '),
  sky(2, '    ░░▒▒▓▓▒▒░░▒▒▓▓██▓▓▒░░▒▒▓▓▒▒░░    '),
  sky(3, '          ░░▒▒░░    ░░▒▒░░  ░░       '),
  `${fg256(255)}      *          .         *    .     ${R}`,
  `${fg256(245)}       ▲         ▲▲               ▲   ${R}`,
  `${fg256(243)}     ▲▲▲▲▲     ▲▲▲▲▲▲▲   ▲▲     ▲▲▲▲▲ ${R}`,
  `${fg256(240)}  ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲${R}`,
  `${fg256(24)}${E('48;5;17')}~~ ~~~ ~~  ~~~~ ~~ ~~~  ~~ ~~~~ ~~ ~~${R}`,
].join('\n') + '\n'

const UP = [
  '   .--.   ',
  '  /    \\  ',
  ' | o  o | ',
  '  \\ ~~ /  ',
  '   ||||   ',
  '   ||||   ',
  '   )()(   ',
]
const DOWN = [
  '   .--.   ',
  '  /    \\  ',
  ' | o  o | ',
  '  \\ ~~ /  ',
  '  /||||\\  ',
  ' / /||\\ \\ ',
  '( (    ) )',
]
const FIELD_W = 40, FIELD_H = 11
const squidFrame = (i) => {
  const pulse = i % 4 < 2
  const y = [3, 2, 1, 1, 2, 3][i % 6]
  const x = 2 + i * 2
  const rows = Array.from({ length: FIELD_H }, () => Array(FIELD_W).fill(' '))
  ;(pulse ? UP : DOWN).forEach((line, r) => [...line].forEach((ch, c) => { if (ch !== ' ') rows[y + r][x + c] = ch }))
  ;[[x + 5, y - 1 - (i % 3)], [x + 3, y - 2 - (i % 2)], [x + 7, y - 3]].forEach(([bx, by], k) => {
    if (by >= 0 && bx < FIELD_W && rows[by][bx] === ' ') rows[by][bx] = k ? '.' : 'o'
  })
  rows[FIELD_H - 1] = [...'~^~~^~~~^~~^~~~^~~^~~~^~~^~~~^~~^~~~^~~^']
  return rows.map((r) => r.join('').replace(/\s+$/, '')).join('\n')
}
const squid = `fps 8\n${Array.from({ length: 12 }, (_, i) => squidFrame(i)).join('\n---\n')}\n`

export const ART_FILES = {
  'kolkrabbi.ans': kolkrabbi,
  'testcard.ans': testcard,
  'aurora.ans': aurora,
  'squid.txt': squid,
  'octopus.txt': OCTOPUS + '\n',
}

/** The samples as a read-only mount: `{ about, list(sub), read(sub) }`. */
export const ART_MOUNT = {
  about: 'art that ships with kol-terminal',
  list(sub) {
    if (sub) throw new Error(`no such folder: /art/${sub}`)
    return Object.entries(ART_FILES).map(([name, text]) => ({ name, dir: false, size: text.length }))
  },
  read(sub) {
    if (!(sub in ART_FILES)) throw new Error(`no such file: /art/${sub}`)
    return ART_FILES[sub]
  },
}
