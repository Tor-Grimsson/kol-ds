import AppClassic from './AppClassic.jsx'

/**
 * @deprecated 2026-12-29 → AppClassic
 *
 * AppStudio: The old name of `AppClassic step="studio"`. The same props.
 */
export default function AppStudio(props) {
  return <AppClassic {...props} step="studio" />
}
