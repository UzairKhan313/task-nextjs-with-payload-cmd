import { getPayload } from 'payload'
import config from '@/payload.config'
import type { SiteConfig } from '@/payload-types'

export async function getSiteConfig(): Promise<SiteConfig | null> {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  try {
    const siteConfig = await payload.findGlobal({
      slug: 'site-config',
    })
    return siteConfig as SiteConfig
  } catch (error) {
    console.error('Error fetching SiteConfig', error)
    return null
  }
}
