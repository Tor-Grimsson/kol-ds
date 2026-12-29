import ClassicFrame from './ClassicFrame.jsx'
import ClassicPages from './ClassicPages.jsx'
import ClassicStudio from './ClassicStudio.jsx'

const STEPS = { frame: ClassicFrame, pages: ClassicPages, studio: ClassicStudio }

/* taxonomy-ok: organism, one app frame in three steps: ClassicFrame, ClassicPages and ClassicStudio (relative) */
/**
 * AppClassic: The Classic app frame, in three steps. `frame`: the app rail, the page beside it and the navigation keys.
 * `pages`: the frame and the standard pages around a tool, Home, Settings, the shortcuts and the search, each only when its
 * prop is passed. `studio`: the pages and a fixed order of them, Home, Library, Create, Use, the app's own pages and
 * Settings. Router-agnostic: pass `currentPath` and `onNavigate`. Every other prop belongs to the step and is described in
 * its file, `ClassicFrame.jsx`, `ClassicPages.jsx` or `ClassicStudio.jsx`.
 *
 * @param {'frame'|'pages'|'studio'} [step='frame']
 * @param {string}    currentPath   the router's current pathname
 * @param {Function}  onNavigate    (path) => void
 * @param {ReactNode} [children]    `frame`: the page. `pages`: the tool. `studio` takes its pages as props
 */
export default function AppClassic({ step = 'frame', ...props }) {
  const Step = STEPS[step]
  return <Step {...props} />
}
