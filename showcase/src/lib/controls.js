export const CONTROL_TONES = ['default', 'primary', 'secondary', 'inverted', 'outline', 'ghost', 'sunken']
export const ALIGNS = ['start', 'end']
export const toneWrap = (tone) => (tone && tone !== 'default' ? `kol-tone-${tone}` : '')
