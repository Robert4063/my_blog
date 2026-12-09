import type { Element, ElementContent, Root } from 'hast'
import { SKIP, visit } from 'unist-util-visit'
import type { VFile } from 'vfile'

function headingLabel(node: ElementContent): string {
  if (node.type === 'text') return node.value
  if (node.type !== 'element') return ''
  if (node.tagName === 'annotation' || node.properties.ariaHidden === 'true') return ''
  return node.children.map(headingLabel).join('')
}

export default function rehypeReadableContent() {
  return (tree: Root, file: VFile) => {
    const headings = new Map(file.data.astro?.headings?.map((heading) => [heading.slug, heading]))

    visit(tree, 'element', (node: Element, index, parent) => {
      if (node.tagName === 'table' && parent && index !== undefined) {
        parent.children[index] = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-scroll'], role: 'region', ariaLabel: '数据表', tabIndex: 0 },
          children: [node]
        }
        return SKIP
      }

      if (!/^h[1-6]$/.test(node.tagName) || typeof node.properties.id !== 'string') return
      const heading = headings.get(node.properties.id)
      if (!heading) return

      let hasMath = false
      visit(node, 'element', (child) => {
        if (child.tagName === 'math') hasMath = true
      })
      // Astro has already generated the ID. Use the MathML text once in the outline.
      if (hasMath) heading.text = headingLabel(node)
    })
  }
}
