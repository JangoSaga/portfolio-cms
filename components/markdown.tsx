'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import rehypeHighlight from 'rehype-highlight'
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize'

// Allow the class names rehype-highlight and language fences rely on.
const schema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [...(defaultSchema.attributes?.code ?? []), ['className']],
    span: [...(defaultSchema.attributes?.span ?? []), ['className']],
    pre: [...(defaultSchema.attributes?.pre ?? []), ['className']],
  },
}

const SAFE = /^(https?:|mailto:|tel:|data:|#|\/)/i

function makeUrlTransform(rawBase: string, repoUrl: string) {
  return (url: string, key: string) => {
    if (!url) return url
    if (SAFE.test(url)) return url
    // Relative asset → resolve against the repo's raw content or blob tree.
    const clean = url.replace(/^\.?\//, '')
    if (key === 'src') return `${rawBase}/${clean}`
    return `${repoUrl}/blob/HEAD/${clean}`
  }
}

export function Markdown({
  content,
  rawBase,
  repoUrl,
}: {
  content: string
  rawBase: string
  repoUrl: string
}) {
  return (
    <div className="prose-portfolio">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        // raw → sanitize (strip unsafe) → highlight (classes added post-sanitize)
        rehypePlugins={[rehypeRaw, [rehypeSanitize, schema], rehypeHighlight]}
        urlTransform={makeUrlTransform(rawBase, repoUrl)}
        components={{
          a: ({ node, ...props }) => <a {...props} target="_blank" rel="noreferrer" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
