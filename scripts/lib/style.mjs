/**
 * style.mjs — a page proves its Style and mode before anything is measured or pictured (plan-2026-12-13-checks-that-see W1).
 *
 * 40 Kolbox pictures were Default: the capture wrote the Style, the app ignored it, and nothing read it back. So a check or
 * a capture script never trusts what it set:
 *
 *   await setStyle(context, { style, mode })      before the first goto: the saved words (`kol-style`, `kol-theme`) and
 *                                                 the attributes on <html> (`data-theme-variant`, `data-theme`), stamped
 *                                                 at document start, the way kol-shell's applyStyle and kol-framework's
 *                                                 applyTheme leave them
 *   await proveStyle(page, { style, mode }, where) after the page settles: reads <html> back and throws, naming `where`,
 *                                                 when the Style or the mode differs (an app that stamps its own wins
 *                                                 over the setting and fails here); never save or measure past it
 *
 * `readStyle(page)` returns what <html> shows: `{ style, mode }`, `default` when no `data-theme-variant` is set, the mode
 * from `data-theme`, else a `dark`/`light` class, else the media query.
 */
export const STYLES = ['default', 'kolbox']
export const MODES = ['light', 'dark']

export async function setStyle(target, { style, mode }) {
  await target.addInitScript(({ style, mode }) => {
    try {
      localStorage.setItem('kol-style', style)
      localStorage.setItem('kol-theme', mode)
      localStorage.setItem('kol-theme-v', '3')
    } catch {}
    const stamp = () => {
      const html = document.documentElement
      if (style === 'default') html.removeAttribute('data-theme-variant')
      else html.setAttribute('data-theme-variant', style)
      html.setAttribute('data-theme', mode)
    }
    if (document.documentElement) stamp()
    else new MutationObserver((_, watch) => { if (document.documentElement) { watch.disconnect(); stamp() } }).observe(document, { childList: true })
  }, { style, mode })
}

export function readStyle(page) {
  return page.evaluate(() => {
    const html = document.documentElement
    const style = html.getAttribute('data-theme-variant') || 'default'
    const attr = html.getAttribute('data-theme')
    const cls = html.classList.contains('dark') ? 'dark' : html.classList.contains('light') ? 'light' : null
    const mode = attr === 'light' || attr === 'dark' ? attr : cls ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    return { style, mode, clash: !!(cls && attr && cls !== attr) }
  })
}

export async function proveStyle(page, want, where) {
  const got = await readStyle(page)
  if (got.style !== want.style || got.mode !== want.mode || got.clash) {
    throw new Error(`${where}: asked for ${want.style} ${want.mode}, the page shows ${got.style} ${got.mode}${got.clash ? ' (its class and data-theme disagree)' : ''}`)
  }
  return got
}
