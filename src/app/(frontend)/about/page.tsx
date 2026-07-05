import { Container } from '@/components/Container'
import { EmptyState } from '@/components/EmptyState'
import { PageContent } from '@/components/PageContent'
import { getPageBySlug } from '@/lib/getPage'

export async function generateMetadata() {
  const page = await getPageBySlug('about')
  if (!page) return { title: 'About' }
  const title = page.metaTitle || page.title || 'About'
  const description = page.metaDescription || ''
  const imageUrl = typeof page.metaImage === 'object' ? page.metaImage?.url : ''
  return {
    title,
    description,
    openGraph: {
      images: imageUrl ? [{ url: imageUrl }] : [],
    }
  }
}

export const revalidate = 0

export default async function AboutPage() {
  const page = await getPageBySlug('about')

  if (!page) {
    return (
      <Container className="py-16">
        <EmptyState slug="about" />
      </Container>
    )
  }

  return <PageContent page={page} />
}
