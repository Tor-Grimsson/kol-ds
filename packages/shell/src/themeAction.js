import { useTheme } from '@kolkrabbi/kol-framework/src/theme.js'

/**
 * useThemeAction — The light and dark toggle as an action. the icon, the label and the press for a rail's head
 * (plan-2026-12-15-browse-alignment 2.1), from kol-framework's `useTheme`, the one theme (`data-theme` on `<html>`,
 * saved as `kol-theme`). An app hands it to `HomeRail headAction`; HomeRail does not draw it itself, since chess
 * puts Search in that place.
 *
 *   <HomeRail headAction={useThemeAction()} … />
 *
 * @returns {{ icon: string, label: string, onClick: Function }}
 */
export function useThemeAction() {
  const { theme, toggle } = useTheme()
  return { icon: 'mode-toggle-01', label: theme === 'dark' ? 'Switch to light' : 'Switch to dark', onClick: toggle }
}
