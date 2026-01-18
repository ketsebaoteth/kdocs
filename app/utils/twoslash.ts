
import { createHighlighter } from 'shiki'
import { transformerTwoslash } from '@shikijs/twoslash'

let highlighter: Awaited<ReturnType<typeof createHighlighter>> | null = null

export async function renderTwoslash(code: string, lang = 'ts') {
  if (!highlighter) {
    highlighter = await createHighlighter({
      themes: ['github-dark'],
      langs: ['ts', 'js']
    })
  }

  return highlighter.codeToHtml(code, {
    lang,
    theme: 'github-dark',
    transformers: [transformerTwoslash()]
  })
}

