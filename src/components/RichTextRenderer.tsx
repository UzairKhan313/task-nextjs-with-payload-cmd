import { RichText } from '@payloadcms/richtext-lexical/react'

import type { Page } from '@/payload-types'

type RichTextRendererProps = {
  content: Page['content']
}

/**
 * Renders Payload's lexical JSON as semantic HTML using the official converter.
 * Visual styling (headings, links, lists, quotes) comes from the `.rich-text`
 * rules in styles.css, so no extra styling dependency (e.g. Tailwind Typography) is needed.
 */
export function RichTextRenderer({ content }: RichTextRendererProps) {
  if (!content) return null

  return <RichText data={content} className="rich-text" />
}
