import { useEffect } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom'

const KEY = 'kol-browser-nav-end'
/* the last screen of the trail outlives a reload; a page opened by its address starts a new trail */
const kept = () => {
  try {
    if (performance.getEntriesByType('navigation')[0]?.type === 'navigate') return 0
    return Number(sessionStorage.getItem(KEY)) || 0
  } catch { return 0 }
}
let end = null

/**
 * useBrowserNav: Back and Forward over the browser's history, for `BrowserTopBar nav`. Each is a press, or undefined
 * when there is no screen of the app that way, and the bar then dims its arrow. A push ends what was forward.
 *
 * Called once, in the app's frame, so it sees every change of screen; a screen reads it from the frame. Mounted only on
 * the pages that draw the bar it misses the pushes between them. Reads react-router's own index in `history.state`.
 *
 * @returns {{ back?: Function, forward?: Function }}
 */
export function useBrowserNav() {
  const navigate = useNavigate()
  const { key } = useLocation()
  const pushed = useNavigationType() === 'PUSH'
  end ??= kept()
  const at = window.history.state?.idx ?? 0
  const last = pushed ? at : Math.max(end, at)
  useEffect(() => {
    end = last
    try { sessionStorage.setItem(KEY, String(last)) } catch { /* it lasts until a reload */ }
  }, [key, last])
  return {
    back: at > 0 ? () => navigate(-1) : undefined,
    forward: at < last ? () => navigate(1) : undefined,
  }
}
