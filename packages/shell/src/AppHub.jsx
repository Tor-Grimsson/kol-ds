import AppClassic from './AppClassic.jsx'

/**
 * @deprecated 2026-12-29 → AppClassic
 *
 * AppHub: The old name of `AppClassic step="pages"`. The same props.
 */
export default function AppHub(props) {
  return <AppClassic {...props} step="pages" />
}
