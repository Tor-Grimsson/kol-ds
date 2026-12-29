import { HARMONIES } from '@kolkrabbi/kol-component'

export default {
  'palette-harmony-wheel': [{ name: 'harmony', label: 'Harmony', options: HARMONIES.slice(0, 4).map((h) => ({ value: h.id, label: h.label.split(' ')[0] })), default: 'analogous' }],
}
