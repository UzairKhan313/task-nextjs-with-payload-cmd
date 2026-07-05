import { getPayload } from 'payload'

import config from '@/payload.config'

export type NavLink = {
  href: string
  label: string
}

/**
 * Fetches every page with "Show in Navbar" checked in the CMS and maps it to
 * a nav link. The `home` slug maps to "/" (the canonical root URL); every
 * other slug maps to "/<slug>" via the dynamic [slug] route.
 */
export async function getNavPages(): Promise<NavLink[]> {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const result = await payload.find({
    collection: 'pages',
    where: { showInNavbar: { equals: true } },
    sort: 'createdAt',
    limit: 100,
    depth: 0,
  })

  return result.docs.map((page) => ({
    href: page.slug === 'home' ? '/' : `/${page.slug}`,
    label: page.title,
  }))
}
