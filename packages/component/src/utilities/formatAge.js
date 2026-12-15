export default function formatAge(ms, now = Date.now()) {
  if (!ms) return ''
  const d = now - ms
  if (d < 36e5) return 'now'
  if (d < 864e5) return `${Math.floor(d / 36e5)}h`
  return `${Math.floor(d / 864e5)}d`
}
