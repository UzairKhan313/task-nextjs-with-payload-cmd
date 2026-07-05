import { Container } from '@/components/Container'
import { EmptyState } from '@/components/EmptyState'
import { PageContent } from '@/components/PageContent'
import { getPageBySlug } from '@/lib/getPage'

export async function generateMetadata() {
  const page = await getPageBySlug('home')
  if (!page) return { title: 'Home' }
  const title = page.metaTitle || page.title || 'Home'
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

// Always hit the database on request so admin edits show up on refresh, even
// after `next build` (Local API calls bypass Next's fetch cache entirely).
export const revalidate = 0

export default async function HomePage() {
  const page = await getPageBySlug('home')

  if (!page) {
    return (
      <Container className="py-16">
        <EmptyState slug="home" />
      </Container>
    )
  }

  return <PageContent page={page} />
}
