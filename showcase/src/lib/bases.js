import BASES_CSS from '@kolkrabbi/kol-theme/kol-color-bases.css?raw'

/**
 * The theme's base colours, read from kol-theme's `kol-color-bases.css` at build: one ramp per theme and hue,
 * in the file's order. Names only; the pages resolve the values live.
 */
export const BASE_RAMPS = [...BASES_CSS.matchAll(/(--kol-base-([a-z]+)-([a-z]+)-(\d+))\s*:/g)].reduce((ramps, [, token, theme, hue, step]) => {
  const last = ramps[ramps.length - 1]
  const ramp = last && last.theme === theme && last.hue === hue ? last : null
  const stop = { token, label: `${hue}-${step}` }
  if (ramp) ramp.stops.push(stop)
  else ramps.push({ theme, hue, name: `${theme} ${hue}`, stops: [stop] })
  return ramps
}, [])

export const BASE_THEMES = [...new Set(BASE_RAMPS.map((r) => r.theme))]
