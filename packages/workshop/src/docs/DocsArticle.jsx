const join = (...classes) => classes.filter(Boolean).join(' ')

const DocsArticle = ({ children, className }) => (
  <article className={join('docs-article flex w-full min-w-0 flex-col gap-6', className)}>{children}</article>
)

export default DocsArticle
