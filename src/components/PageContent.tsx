import { Container } from '@/components/Container'
import { PageHero } from '@/components/PageHero'
import { RichTextRenderer } from '@/components/RichTextRenderer'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/payload-types'

type PageContentProps = {
  page: Page
}

/** Shared hero + rich-text layout used by every CMS-driven route. */
export function PageContent({ page }: PageContentProps) {
  if (page.blocks && page.blocks.length > 0) {
    return (
      <main>
        <RenderBlocks blocks={page.blocks} />
      </main>
    )
  }

  return (
    <main>
      <PageHero title={page.title} />
      <Container className="py-12 sm:py-16">
        <RichTextRenderer content={page.content} />
      </Container>
    </main>
  )
}
