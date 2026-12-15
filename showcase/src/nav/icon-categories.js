export const ICON_CATEGORIES = {
  'kol-icon-set-interface': [],
  'kol-icon-set-editor': [],
  'kol-icon-set-signal': [
    { slug: 'waves', name: 'Waves', groups: ['wave'] },
    { slug: 'patterns', name: 'Patterns', groups: ['dither', 'ascii', 'line', 'radial'] },
    { slug: 'color-gradient', name: 'Color & gradient', groups: ['generator', 'color'] },
    { slug: 'control', name: 'Control', groups: ['logic', 'sequence', 'transport', 'cable'] },
    { slug: 'geometry', name: 'Geometry', groups: ['shape'] },
  ],
  'kol-icon-set-external': [],
}

export const findCategory = (set, slug) => ICON_CATEGORIES[set]?.find((c) => c.slug === slug) ?? null
export const categoryOf = (set, folder) => ICON_CATEGORIES[set]?.find((c) => c.groups.includes(folder)) ?? null
