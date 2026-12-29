import AppClassic from './AppClassic.jsx'

/**
 * @deprecated 2026-12-29 → AppClassic
 *
 * AppShell: The old name of `AppClassic step="frame"`, the same props.
 */
export default function AppShell(props) {
  return <AppClassic {...props} step="frame" />
}
