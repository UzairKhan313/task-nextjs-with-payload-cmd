import { getPayload } from 'payload'

import config from '@/payload.config'
import type { Page } from '@/payload-types'

/**
 * Fetches a single Page by its slug using Payload's Local API.
 * Local API hits Postgres directly (no HTTP, no Next fetch-cache), so callers
 * always see the latest admin edits — pair with `export const revalidate = 0`
 * in the route to also prevent Next from statically caching the rendered HTML.
 */
export async function getPageBySlug(slug: string): Promise<Page | null> {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  })

  return result.docs[0] ?? null
}
