const join = (...classes) => classes.filter(Boolean).join(' ')

const DocsHeader = ({ title, subtitle, meta = [], className }) => (
  <header className={join('docs-header flex flex-col gap-3', className)}>
    {title ? <h1 className="kol-doc-heading">{title}</h1> : null}
    {subtitle ? <p className="kol-doc-lede">{subtitle}</p> : null}
    {Array.isArray(meta) && meta.length > 0 ? (
      <div className="docs-meta kol-helper-10 text-body">
        {meta.map(({ label, value }) => (
          <span key={label}>
            <strong>{label}</strong> {value}
          </span>
        ))}
      </div>
    ) : null}
  </header>
)

export default DocsHeader
