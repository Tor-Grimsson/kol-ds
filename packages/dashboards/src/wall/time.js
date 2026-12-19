export const pad = (n) => String(n).padStart(2, '0')
export const isoDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const mins = (t) => (t ? +t.slice(0, 2) * 60 + +t.slice(3, 5) : 0)
export const hhmm = (m) => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`
export const addDays = (day, n) => { const d = new Date(`${day}T00:00`); d.setDate(d.getDate() + n); return isoDay(d) }
export const endOf = (e) => (e.end ? mins(e.end) : mins(e.time) + 60)
export const ago = (now, t) => {
  const h = (now - new Date(t)) / 36e5
  if (h < 1) return `${Math.max(1, Math.round(h * 60))} min`
  return h < 24 ? `${Math.round(h)} h` : `${Math.round(h / 24)} d`
}
