import Markdown from 'react-markdown'
import gfm from 'remark-gfm'
import { markdownInfo, remarkEditorial } from '../lib/markdown'
import { Icon } from './Icons'

export function markdownHeadings(markdown) {
  return markdownInfo(markdown).headings.map(({ id, title }) => [id, title])
}

const lines = text => String(text).trim().split('\n').map(line => line.trim()).filter(Boolean)
const cells = line => line.split('|').map(part => part.trim())

/**
 * ```flow — first line is the caption; each following line is "Title | Question | optional repeat note";
 * lines starting with "note:" are shown under the steps.
 */
function FlowDiagram({ source }) {
  const [caption, ...rest] = lines(source)
  const steps = rest.filter(line => !line.startsWith('note:')).map(cells)
  const notes = rest.filter(line => line.startsWith('note:')).map(line => line.slice(5).trim())
  return <figure className="flow-diagram">
    <figcaption>{caption}</figcaption>
    <ol className="flow-steps">{steps.map(([title, question, repeat]) => <li key={title} className={repeat ? 'repeats' : undefined}>
      <strong>{title}</strong>{question && <span>{question}</span>}
      {repeat && <em className="repeat-note"><Icon name="refresh" size={14} />{repeat}</em>}
    </li>)}</ol>
    {notes.map(note => <p key={note} className="flow-note">{note}</p>)}
  </figure>
}

/** ```lenses — first line is the caption; each following line is "Letter | Name | Core question". */
function LensDiagram({ source }) {
  const [caption, ...rest] = lines(source)
  return <figure className="lens-diagram">
    <figcaption>{caption}</figcaption>
    <ol className="lens-list">{rest.map(cells).map(([letter, name, question]) => <li key={name}>
      <span className="lens-letter" aria-hidden="true">{letter}</span><strong>{name}</strong><span className="lens-question">{question}</span>
    </li>)}</ol>
  </figure>
}

export function MarkdownArticle({ markdown }) {
  return <Markdown remarkPlugins={[gfm, remarkEditorial]} skipHtml components={{
    h1: ({ id, children }) => <h2 id={id}>{children}</h2>,
    table: ({ children }) => <div className="table-scroll md-table" role="region" tabIndex={0} aria-label="Table, scrollable">
      <table>{children}</table>
    </div>,
    th: ({ children, ...props }) => <th {...props} scope="col">{children}</th>,
    pre: ({ children }) => {
      const language = children?.props?.className
      const source = children?.props?.children
      if (language === 'language-flow') return <FlowDiagram source={source} />
      if (language === 'language-lenses') return <LensDiagram source={source} />
      if (language !== 'language-diagram') return <pre>{children}</pre>
      const [caption, ...description] = String(source).trim().split('\n')
      return <figure className="inset"><figcaption>{caption}</figcaption><p className="diagram-text">{description.join('\n')}</p></figure>
    },
  }}>{markdown}</Markdown>
}
