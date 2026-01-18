
import { createHighlighter } from 'shiki'
import { transformerTwoslash } from '@shikijs/twoslash'

let highlighter: Awaited<ReturnType<typeof createHighlighter>>

export async function highlight(code: string, lang = 'ts') {
  if (!highlighter) {
    highlighter = await createHighlighter({
      themes: ['github-dark'],
      langs: ['ts', 'js', 'json']
    })
  }

  return highlighter.codeToHtml(code, {
    lang,
    theme: 'Andromeeda',
    transformers: [transformerTwoslash()],
    cssVariablePrefix: '--shiki-'
  })
}

