export const stage = 'full'

/* One sampler document under `data-markdown`: the toolbar's variant is the mode, nothing else on the page changes.
 * The five sets are kol-theme's kol-markdown.css (one Figma `markdown-sets/<set>` each). A mode that names no style for an
 * element leaves it on the inherited type (site's elements are article's). */
export const variants = ['article', 'site', 'research', 'folio', 'workshop']

export default function MarkdownModesPreview({ variant = 'article' }) {
  return (
    <div data-markdown={variant} className="max-w-3xl p-8 text-[color:var(--kol-fg-body)]">
      <p className="kol-md-label">{variant} mode</p>
      <h1>Heading one, the document title</h1>
      <p className="kol-md-lede">A lede runs a size above the body and sets the document's voice before the first paragraph.</p>
      <h2>Heading two</h2>
      <p>Body copy sets the measure. It carries <strong>strong</strong>, <em>emphasis</em>, <a href="#md">a link</a> and <code>inline code</code>, and runs long enough to wrap onto a second line so the leading shows.</p>
      <h3>Heading three</h3>
      <ul><li>The first list item</li><li>The second list item, longer so it wraps onto another line of the page</li></ul>
      <ol><li>A numbered first step</li><li>A numbered second step</li></ol>
      <h4>Heading four</h4>
      <blockquote><p>A quotation, set apart from the body.</p><cite>A source</cite></blockquote>
      <h5>Heading five</h5>
      <pre><code>{'const mode = "folio"\nroot.dataset.markdown = mode'}</code></pre>
      <h6>Heading six</h6>
      <table>
        <thead><tr><th>Role</th><th>Size</th><th>Leading</th></tr></thead>
        <tbody><tr><td>Body</td><td>16</td><td>24</td></tr><tr><td>Caption</td><td>12</td><td>16</td></tr></tbody>
      </table>
      <figure><div className="h-24 bg-[color:var(--kol-fg-08)]" /><figcaption>A figure caption under its plate.</figcaption></figure>
      <ol className="fns"><li>A footnote, set small under the passage that cites it.</li></ol>
      <footer>Footer line, the last small print.</footer>
    </div>
  )
}
