import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import { toString } from 'mdast-util-to-string'

export const anchorId = title => title.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')
const parser = unified().use(remarkParse).use(remarkGfm)

function visit(node, callback) {
  callback(node)
  for (const child of node.children || []) visit(child, callback)
}

function annotate(tree) {
  const definitions = new Map()
  visit(tree, node => {
    if (node.type === 'definition') definitions.set(node.identifier, node.url)
  })
  const headings = [], links = [], citations = []
  visit(tree, node => {
    if (node.type === 'heading') {
      const title = toString(node)
      const id = anchorId(title)
      headings.push({ id, title, depth: node.depth })
      node.data = { ...node.data, hProperties: { id } }
    }
    const url = node.type === 'link' ? node.url : node.type === 'linkReference' ? definitions.get(node.identifier) : null
    if (url) {
      const label = toString(node)
      links.push({ url, label })
      if (url.startsWith('#cite-')) {
        const id = url.slice(6)
        const backlink = 'cite-back-' + id + '-' + (citations.length + 1)
        citations.push({ id, backlink, label })
        node.data = { ...node.data, hProperties: { id: backlink, className: 'inline-citation' } }
      }
    }
    if (node.type === 'blockquote') {
      const first = node.children?.[0]?.children?.[0]
      const labels = ['NOTE', 'TIP', 'IMPORTANT', 'WARNING']
      if (first?.type === 'text') {
        const label = labels.find(value => first.value.startsWith('[!' + value + ']'))
        if (label) {
          first.value = label[0] + label.slice(1).toLowerCase() + ' · ' + first.value.slice(label.length + 3).trimStart()
          node.data = { ...node.data, hProperties: { className: 'inset' } }
        }
      }
    }
  })
  return { headings, links, citations, text: toString(tree) }
}

export function markdownInfo(markdown) {
  return annotate(parser.parse(markdown))
}

export function remarkEditorial() {
  return tree => { annotate(tree) }
}
