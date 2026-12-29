const PART = Symbol.for('@kolkrabbi/kol-component/markdownPreview')

/**
 * markdownPreview: what `KindPreview` draws a markdown file with. kol-framework reads this package, so its `MarkdownBody`
 * cannot be imported here: kol-framework hands its part over when it loads, and every app on kol-framework or kol-shell has it.
 * An app may hand over its own. With nothing handed over the file stands as its source in a `CodeBlock`.
 *
 * @param {Component} Part  takes `source`, the markdown without its frontmatter
 */
export const registerMarkdownPreview = (Part) => { globalThis[PART] = Part }
export const markdownPreview = () => globalThis[PART]
