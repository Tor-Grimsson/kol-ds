export const SURFACES = {
  primary: 'bg-surface-primary',
  secondary: 'bg-surface-secondary',
  tertiary: 'bg-surface-tertiary',
  inverse: 'bg-surface-inverse',
  auto: 'bg-auto',
  none: '',
}
export const surfaceClass = (background, fallback = 'none') => {
  const key = background ?? fallback
  return key in SURFACES ? SURFACES[key] : key
}
