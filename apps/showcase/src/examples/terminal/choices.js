import { HOME_LAYOUTS, THEMES } from '@kolkrabbi/kol-terminal'

export default {
  home: [{ name: 'layout', label: 'Layout', options: HOME_LAYOUTS.map((value) => ({ value, label: value })), default: 'banner' }],
  themes: [{ name: 'theme', label: 'Theme', options: THEMES.map(({ id, name }) => ({ value: id, label: name })), default: 'tui' }],
}
