import { useLayoutEffect, useRef } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { IconFrame, SearchInput, Tooltip, glyphSize } from '@kolkrabbi/kol-component'
import ThemeToggle from './ThemeToggle.jsx'

/**
 * ShellHeader — the shell's sticky two-row top chrome.
 *
 * Row 1 is the brand block (consumer-supplied `brand` node — logo, wordmark,
 * link element, whatever the app wants) plus right-side controls: an `actions`
 * slot, the framework ThemeToggle, and an optional hamburger. Row 2 is a
 * horizontal section-tab strip plus an optional inline search and the
 * dock-left / dock-right rail toggles. The bar is stateless — every action is
 * delegated up via callbacks; only ThemeToggle owns state (its own).
 *
 * Router-agnostic: tabs are plain anchors built from `nav` items
 * (`{ label, href, icon? }`). Active styling keys on `aria-current="page"`,
 * set by the `isActive(href)` predicate; `onNavigate(event, item)` is the
 * client-routing seam (preventDefault + push in the consumer).
 *
 * Row 2 renders only when it has content (tabs, search, or a rail toggle).
 * Tab-strip chrome (mono type, active underline, hidden scrollbar, wide-
 * viewport bumps) lives in kol-framework.css under kol-shell-header-*.
 *
 * Every icon-only control is Tooltip-wrapped and aria-labelled, the bar is a
 * real `<header>` landmark, and the theme toggle steps up a step at lg+ —
 * folded in from the kol-website workshop fork (2026-07-30), which existed
 * only to add these. Consumers get ONE header; the fork is retired.
 *
 * @param {ReactNode} brand          Row-1 left slot — logo/wordmark + link, consumer-supplied
 * @param {Array}     nav            section tabs: [{ label, href, icon? }]
 * @param {Function}  isActive       (href) => boolean — marks the active tab
 * @param {Function}  onNavigate     (event, item) => void — tab click seam for client routing
 * @param {boolean|Object} search    Row-2 inline search; object spreads onto SearchInput
 *                                   ({ value, onChange, onFocus, placeholder, shortcutHint, onClear, … })
 * @param {ReactNode} actions        Row-1 trailing slot before the theme toggle (e.g. a search-overlay trigger)
 * @param {boolean}   showThemeToggle render the framework ThemeToggle (default true)
 * @param {Function}  onMenuClick    hamburger click; button renders only when set
 * @param {boolean}   menuBelowLg     the hamburger shows only below `lg` (2026-09-30, the names audit — on a desktop the tab row's own
 *                                    rail toggles do its job, so it read as a duplicate; default false keeps every consumer as it was)
 * @param {Function}  onNavToggle    dock-left click → toggle left nav; button renders only when set (lg+)
 * @param {Function}  onTocToggle    dock-right click → toggle TOC rail; button renders only when set (lg+)
 * @param {boolean}   navCollapsed   tints the dock-left button
 * @param {boolean}   tocCollapsed   tints the dock-right button
 * @param {boolean}   hideTop        drop Row 1 (WorkshopSettingsRailAndBars, kol-hq 2026-10-29 — the workshop's `<` key)
 * @param {boolean}   hideTabs       drop Row 2 (the workshop's `>` key); both hidden, the header is not drawn and the
 *                                   content takes its height
 * @param {string}    className      extra classes on the outer bar
 */

/* ONE header-action glyph size (user 2026-08-01: "icon in navbar is small and
 * wrong"). The row mixed sizes: the ThemeToggle draws its solo glyph at 24 on
 * the `lg` step while search, GitHub and the hamburger sat at 18 — four
 * controls, two scales, in a row eight inches wide.
 *
 * It is NOT an independent number. Every header control is a `lg` step, and
 * `SOLO.lg` (hooks/glyphLadders.js) is 24 — this constant is that ladder step
 * under a name the chrome can import. Naming it once was not enough on its own:
 * it shipped exported and the two rail toggles still hardcoded 18 three rows
 * below it, which is the whole reason the row looked wrong after the fix. The
 * durable answer is that no header control writes a glyph size at all — it
 * writes `size="lg"` and the ladder resolves it.
 *
 * @deprecated 2026-08-01 — **zero consumers as of this change.** Every header
 * control now names its step and takes the glyph from `SOLO`. Kept exported
 * because it is public API of a published package (breaking an export needs a
 * changeset + major bump); a consumer still importing it gets the right number,
 * it is just no longer how the chrome decides. Passing it as `iconSize` is the
 * anti-pattern this whole change removes: it pins the glyph while leaving the
 * SQUARE on whatever step the call site forgot to set, which is precisely how
 * the search trigger ended up drawing an lg glyph in an md box. */
export const HEADER_ICON = 24

export default function ShellHeader({
  brand,
  nav = [],
  isActive,
  onNavigate,
  search,
  actions,
  showThemeToggle = true,
  onMenuClick,
  menuBelowLg = false,
  onNavToggle,
  onTocToggle,
  navCollapsed,
  tocCollapsed,
  hideTop = false,
  hideTabs = false,
  className = '',
}) {
  const hasTabRow = !hideTabs && (nav.length > 0 || Boolean(search) || Boolean(onNavToggle) || Boolean(onTocToggle))

  const tabsRef = useRef(null)
  const activeHref = nav.find((item) => (isActive ? isActive(item.href) : false))?.href
  useLayoutEffect(() => {
    const strip = tabsRef.current
    const tab = strip?.querySelector('[aria-current="page"]')
    if (!strip || !tab) return
    const s = strip.getBoundingClientRect()
    const t = tab.getBoundingClientRect()
    if (t.left >= s.left && t.right <= s.right) return
    strip.scrollLeft += t.left - s.left
  }, [activeHref])

  if (hideTop && !hasTabRow) return null

  return (
    <header className={`kol-shell-header sticky top-0 z-50 shrink-0 bg-surface-primary ${className}`.trim()}>
      {!hideTop && (
      <div className="border-b border-fg-08">
        <div className="w-full py-4" style={{ paddingInline: 'var(--kol-pad-chrome-x)' }}>
          <div className="flex items-center justify-between">
            <div className="kol-shell-header-brand flex min-w-0 items-center gap-8">
              {brand}
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {actions}
              {showThemeToggle && (
                <>
                  <ThemeToggle fill="none" label={false} size="xs" />
                </>
              )}
              {onMenuClick && (
                <Tooltip label="Menu">
                  <IconFrame
                    name="hamburger"
                    variant="nav"
                    size="sm"
                    className={menuBelowLg ? 'lg:hidden' : ''}
                    onClick={onMenuClick}
                    aria-label="Open navigation menu"
                  />
                </Tooltip>
              )}
            </div>
          </div>
        </div>
      </div>
      )}

      {hasTabRow && (
        <div className="border-b border-fg-08">
          <div className="w-full" style={{ paddingInline: 'var(--kol-pad-chrome-x)' }}>
            <div className="kol-shell-header-tabs" ref={tabsRef}>
              <nav className="flex flex-1 gap-6" aria-label="Sections">
                {nav.map((item) => {
                  const active = isActive ? isActive(item.href) : false
                  return (
                    <a
                      key={item.href ?? item.label}
                      href={item.href}
                      className="kol-shell-header-tab"
                      aria-current={active ? 'page' : undefined}
                      onClick={onNavigate ? (event) => onNavigate(event, item) : undefined}
                    >
                      {item.icon && <IconLoader name={item.icon} size={glyphSize('sm')} />}
                      {item.label}
                    </a>
                  )
                })}
              </nav>
              {search && (
                <SearchInput
                  className="shrink-0 self-center"
                  aria-label="Search"
                  {...(search === true ? {} : search)}
                />
              )}
              {(onNavToggle || onTocToggle) && (
                <div className="hidden lg:flex items-center gap-1 pb-2">
                  {onNavToggle && (
                    <Tooltip label="Navigation">
                      <IconFrame
                        name="panel-left"
                        variant={navCollapsed ? 'ghost' : 'nav'}
                        size="sm"
                        onClick={onNavToggle}
                        aria-label="Toggle navigation sidebar"
                        aria-pressed={!navCollapsed}
                      />
                    </Tooltip>
                  )}
                  {onTocToggle && (
                    <Tooltip label="Contents">
                      <IconFrame
                        name="panel-right"
                        variant={tocCollapsed ? 'ghost' : 'nav'}
                        size="sm"
                        onClick={onTocToggle}
                        aria-label="Toggle table of contents sidebar"
                        aria-pressed={!tocCollapsed}
                      />
                    </Tooltip>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
