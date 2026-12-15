export default function Specimen({ title, ships, handBuilt = [], children }) {
  return (
    <section className="flex flex-col gap-3 border-t border-fg-08 py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="kol-doc-section-title">{title}</h2>
        {ships && <code className="kol-doc-code-inline">{ships}</code>}
      </div>
      <div
        className="flex flex-wrap items-start gap-4 overflow-x-auto rounded-[var(--kol-radius-sm)] bg-surface-secondary p-4"
      >
        {children}
      </div>
      {handBuilt.length > 0 && (
        <ul className="kol-doc-caption flex flex-col gap-1">
          {handBuilt.map((h) => <li key={h}>Hand-built · {h}</li>)}
        </ul>
      )}
    </section>
  )
}
