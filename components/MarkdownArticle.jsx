import Markdown from 'react-markdown'
import gfm from 'remark-gfm'
import { markdownInfo, remarkEditorial } from '../lib/markdown'

export function markdownHeadings(markdown) {
  return markdownInfo(markdown).headings.map(({ id, title }) => [id, title])
}

export function MarkdownArticle({ markdown }) {
  return <Markdown remarkPlugins={[gfm, remarkEditorial]} skipHtml components={{
    h1: ({ id, children }) => <h2 id={id}>{children}</h2>,
    table: ({ children }) => <div className="table-scroll" role="region" tabIndex={0} aria-label="Article table">
      <table><caption>Article comparison or reference data</caption>{children}</table>
    </div>,
    th: ({ children, ...props }) => <th {...props} scope="col">{children}</th>,
    pre: ({ children }) => {
      if (children?.props?.className !== 'language-diagram') return <pre>{children}</pre>
      const [caption, ...description] = String(children.props.children).trim().split('\n')
      return <figure className="inset"><figcaption>{caption}</figcaption><p className="diagram-text">{description.join('\n')}</p></figure>
    },
  }}>{markdown}</Markdown>
}
