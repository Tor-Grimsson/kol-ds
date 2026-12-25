import { HOME } from '../core/fs.js'
import { keyRows } from '../core/keymap.js'
import { THEMES, themeOf } from '../themes.js'

const pad = (s, n) => (s.length >= n ? `${s} ` : s + ' '.repeat(n - s.length))
const flagsOf = (args) => ({ f: args.filter((a) => /^-[a-z]+$/i.test(a)).join(''), rest: args.filter((a) => !/^-[a-z]+$/i.test(a)) })
const isUrl = (s) => /^https?:\/\/\S+$/i.test(s)
export const lsLines = (entries) => entries.map((e) => `  ${pad(e.dir ? `${e.name}/` : e.name, 28)}${e.note ?? (e.size != null ? `${e.size} B` : '')}`.trimEnd())
const withHelp = (fn, line, usage) => Object.assign(fn, { help: { line, usage } })

export const FILTER_HELP = {
  echo: ['print words, or write them to a file (> replaces, >> adds)', 'echo <words> [> file]'],
  grep: ['keep the lines that match; -i any case, -v the others, -c count', 'grep [-ivc] <pattern> [file]'],
  head: ['the first lines, 10 unless -n N', 'head [-n N] [file]'],
  tail: ['the last lines, 10 unless -n N', 'tail [-n N] [file]'],
  wc: ['count lines, words and characters; -l -w -c one of them', 'wc [-lwc] [file]'],
  sort: ['sort lines; -n by number, -r reversed, -u once each', 'sort [-nru] [file]'],
  uniq: ['drop a line that repeats the one before', 'uniq [file]'],
  seq: ['count from one number to another', 'seq [from] <to>'],
  sleep: ['wait some seconds; Ctrl+C stops it', 'sleep <s>'],
  true: ['exit 0', 'true'],
  false: ['exit 1', 'false'],
}

export const helpOf = (name, prog) => prog?.help ?? (FILTER_HELP[name] ? { line: FILTER_HELP[name][0], usage: FILTER_HELP[name][1] } : null)

export function makeBuiltins({ fs, history, aliases, saveAliases, keymap }) {
  const abs = (p, io) => fs.resolve(p, io.env)

  const programs = {
    help: withHelp(([, name], io) => {
      const table = io.shell.table
      if (name) {
        const prog = table[name.toLowerCase()]
        const h = helpOf(name.toLowerCase(), prog)
        if (!prog) { io.err(`help: no command ${name}`); return 1 }
        io.out(h?.usage ?? name)
        io.out(`  ${h?.line ?? 'no help written for it'}`)
        return 0
      }
      const names = Object.keys(table).sort()
      io.out('commands. help <name> for one, keys for the keys')
      for (const n of names) {
        const h = helpOf(n, table[n])
        if (h?.hidden) continue
        io.out(`  ${pad(n, 12)}${h?.line ?? ''}`)
      }
      return 0
    }, 'every command with its line; help <name> for one', 'help [name]'),
    keys: withHelp((_, io) => {
      const rows = keyRows(keymap())
      const w = Math.max(...rows.map(([k]) => k.length)) + 3
      const groups = [['the terminal', (k) => /Option|Alt/.test(k)], ['the line', () => true]]
      const seen = new Set()
      for (const [title, test] of groups) {
        const mine = rows.filter(([k]) => !seen.has(k) && test(k))
        if (!mine.length) continue
        io.out(title)
        mine.forEach(([k, about]) => { seen.add(k); io.out(`  ${pad(k, w)}${about}`) })
      }
      io.out('in a game or an animation')
      io.out(`  ${pad('q, Esc', w)}leave it`)
      io.out(`  ${pad('Ctrl+C', w)}stop it`)
      return 0
    }, 'every key the terminal reads', 'keys'),
    theme: withHelp(([, id], io) => {
      if (!id) {
        THEMES.forEach((t) => io.out(`${t.id === io.env.theme ? '* ' : '  '}${pad(t.id, 12)}${t.name}: ${t.line}`))
        io.out('theme <name> switches; it is kept')
        return 0
      }
      const t = themeOf(id.toLowerCase())
      if (!t) { io.err(`theme: no theme ${id}. theme lists them`); return 1 }
      io.setTheme(t.id)
      io.out(`→ ${t.name}`)
      return 0
    }, 'list the themes, or switch to one', 'theme [name]'),
    home: withHelp((_, io) => { io.home(); return 0 }, 'the home screen', 'home'),
    clear: withHelp((_, io) => { io.clear(); return 0 }, 'clear the screen (Ctrl+L)', 'clear'),
    pwd: withHelp((_, io) => { io.out(io.env.cwd); return 0 }, 'where you are', 'pwd'),
    ls: withHelp(async ([, ...args], io) => {
      const { rest } = flagsOf(args)
      const entries = await fs.list(rest[0] ?? '.', { env: io.env })
      lsLines(entries).forEach((l) => io.out(l))
      if (!io.piped && !entries.length) io.out('(empty)')
      return 0
    }, 'list a folder', 'ls [folder]'),
    cd: withHelp(async ([, target = '~'], io) => {
      const to = abs(target, io)
      if (!(await fs.isDir(to, { env: io.env }))) { io.err(`cd: no such folder: ${target}`); return 1 }
      io.setDir(to)
      return 0
    }, 'go to a folder; cd alone goes home', 'cd [folder]'),
    cat: withHelp(async ([, ...files], io) => {
      if (!files.length) { (io.stdin ?? []).forEach((l) => io.out(l)); return 0 }
      for (const f of files) (await fs.read(f, { env: io.env })).replace(/\n$/, '').split('\n').forEach((l) => io.out(l))
      return 0
    }, 'print a file; with a pipe it passes its input on', 'cat <file>…'),
    touch: withHelp(async ([, ...names], io) => { for (const n of names) { try { await fs.read(n, { env: io.env }) } catch { await fs.write(n, '', { env: io.env }) } } return 0 }, 'make an empty file', 'touch <file>'),
    rm: withHelp(async ([, ...names], io) => {
      if (!names.length) { io.err('usage: rm <file>'); return 1 }
      for (const n of names) { await fs.remove(n, { env: io.env }); io.out(`moved ${n} to ~/.trash`) }
      return 0
    }, 'move a file of yours to ~/.trash', 'rm <file>'),
    mkdir: withHelp(([, name], io) => { io.out(`folders appear when a file is written in them: echo hi > ${name ?? 'folder'}/note.md`); return 0 }, 'how folders are made here', 'mkdir <name>'),
    edit: withHelp(async ([, name], io) => {
      if (!name) { io.err('usage: edit <file>'); return 1 }
      let text = ''
      try { text = await fs.read(name, { env: io.env }) } catch {   }
      const saved = await io.edit({ name, text })
      if (saved === null) { io.out('left without saving'); return 0 }
      await fs.write(name, saved, { env: io.env })
      io.out(`saved ${name}, ${saved.length} characters`)
      return 0
    }, 'write or change a file; Ctrl+S saves, Esc leaves', 'edit <file>'),
    open: withHelp(async ([, target = ''], io) => {
      if (isUrl(target)) { io.openLink(target); io.out({ text: `opened ${target}`, href: target }); return 0 }
      if (!target) { io.err('usage: open <url|file>'); return 1 }
      const text = await fs.read(target, { env: io.env })
      io.openLink(URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' })))
      io.out(`opened ${target} in a tab`)
      return 0
    }, 'open a link, or a file in a tab', 'open <url|file>'),
    get: withHelp(async ([, target], io) => {
      if (!target) { io.err('usage: get <file>'); return 1 }
      const href = URL.createObjectURL(new Blob([await fs.read(target, { env: io.env })], { type: 'text/plain;charset=utf-8' }))
      const name = abs(target, io).split('/').pop()
      io.download(href, name)
      io.out(`downloading ${name}`)
      return 0
    }, 'download a file', 'get <file>'),
    cp: withHelp((argv, io) => copy(argv, io, false), 'copy a file', 'cp <from> <to>'),
    mv: withHelp((argv, io) => copy(argv, io, true), 'move a file', 'mv <from> <to>'),
    alias: withHelp(([, ...args], io) => {
      const a = aliases()
      if (!args.length) { Object.entries(a).forEach(([k, v]) => io.out(`  ${k}='${v}'`)); if (!Object.keys(a).length) io.out('no aliases. alias ll=\'ls -a\' makes one'); return 0 }
      const m = /^([\w-]+)=(.*)$/.exec(args.join(' '))
      if (!m) { io.err("usage: alias name='command'"); return 1 }
      a[m[1]] = m[2].replace(/^['"]|['"]$/g, '')
      saveAliases(a)
      io.out(`${m[1]} → ${a[m[1]]}`)
      return 0
    }, 'list your aliases, or make one', "alias [name='command']"),
    unalias: withHelp(([, name], io) => { const a = aliases(); delete a[name]; saveAliases(a); io.out(`removed ${name}`); return 0 }, 'remove an alias', 'unalias <name>'),
    history: withHelp((_, io) => { history.list().slice().reverse().forEach((t, i) => io.out(`  ${String(i + 1).padStart(4)}  ${t}`)); return 0 }, 'what you typed, newest last; Ctrl+R searches it', 'history'),
  }
  programs.man = withHelp((argv, io) => programs.help(argv, io), 'what a command does', 'man <command>')
  programs.nano = Object.assign((argv, io) => programs.edit(argv, io), { help: { line: 'the same as edit', usage: 'nano <file>', hidden: true } })
  programs.vi = Object.assign((argv, io) => programs.edit(argv, io), { help: { line: 'the same as edit', usage: 'vi <file>', hidden: true } })
  return programs

  async function copy([cmd, ...args], io, move) {
    const { rest } = flagsOf(args)
    const [from, toArg] = rest
    if (!from || !toArg) { io.err(`usage: ${cmd} <from> <to>`); return 1 }
    const src = abs(from, io)
    let dest = abs(toArg, io)
    if (toArg.endsWith('/') || (await fs.isDir(dest, { env: io.env }))) dest = `${dest}/${src.split('/').pop()}`
    await fs.write(dest, await fs.read(from, { env: io.env }), { env: io.env })
    io.out(`${move ? 'moved' : 'copied'} to ${dest.replace(HOME, '~')}`)
    if (move) await fs.remove(from, { env: io.env })
    return 0
  }
}
