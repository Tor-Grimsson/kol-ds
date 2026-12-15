import { warnJsx } from './warnJsx.js'

export default function About({ about }) {
  if (about == null) return null
  if (typeof about === 'string' || Array.isArray(about)) {
    return (
      <div className="kol-mono-14 text-fg-48" style={{ maxWidth: 640 }}>
        {(Array.isArray(about) ? about : [about]).map((p, i) => <p key={i} className={i ? 'mt-4' : ''}>{p}</p>)}
      </div>
    )
  }
  warnJsx('app.about', 'Pass a string, or an array of paragraphs.')
  return <div className="kol-mono-14 text-fg-48" style={{ maxWidth: 640 }}>{about}</div>
}
