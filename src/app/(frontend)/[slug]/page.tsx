import { notFound } from 'next/navigation'

import { PageContent } from '@/components/PageContent'
import { getPageBySlug } from '@/lib/getPage'

export const revalidate = 0

type PageProps = {
  params: Promise<{ slug: string }>
}

// Renders any Payload page by its slug at /<slug> (e.g. /services).
// Next.js always prefers a matching static route (like /about) over this
// dynamic one, so the dedicated Home/About routes are unaffected.
export default async function SlugPage({ params }: PageProps) {
  const { slug } = await params
  const page = await getPageBySlug(slug)

  if (!page) {
    notFound()
  }

  return <PageContent page={page} />
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const page = await getPageBySlug(slug)

  if (!page) return { title: 'Page not found' }

  const title = page.metaTitle || page.title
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
