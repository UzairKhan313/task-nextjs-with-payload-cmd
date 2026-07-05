// `next dev` loads .env automatically; standalone CLI scripts (payload run) do not.
import 'dotenv/config'

import { getPayload } from 'payload'

import config from './payload.config'

/**
 * Idempotently creates the Home and About pages so the frontend has content
 * to render right away. Safe to re-run — skips any slug that already exists.
 * Run with: npm run seed
 */
async function seed() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const pagesToSeed = [
    {
      title: 'Home',
      slug: 'home',
      showInNavbar: true,
      content: {
        root: {
          type: 'root',
          direction: 'ltr' as const,
          format: '' as const,
          indent: 0,
          version: 1,
          children: [
            {
              type: 'paragraph',
              version: 1,
              children: [
                {
                  type: 'text',
                  version: 1,
                  text: 'Welcome to our site. This content is managed entirely through the Payload admin panel — edit this page there and refresh to see your changes.',
                },
              ],
            },
          ],
        },
      },
    },
    {
      title: 'About',
      slug: 'about',
      showInNavbar: true,
      content: {
        root: {
          type: 'root',
          direction: 'ltr' as const,
          format: '' as const,
          indent: 0,
          version: 1,
          children: [
            {
              type: 'paragraph',
              version: 1,
              children: [
                {
                  type: 'text',
                  version: 1,
                  text: 'This is the About page. Its title and content live in Payload CMS and can be edited at any time from the admin panel.',
                },
              ],
            },
          ],
        },
      },
    },
  ]

  for (const pageData of pagesToSeed) {
    const existing = await payload.find({
      collection: 'pages',
      where: { slug: { equals: pageData.slug } },
      limit: 1,
    })

    if (existing.docs.length > 0) {
      const doc = existing.docs[0]

      // Field was added after these pages were first seeded — backfill it
      // without touching any content the doc may have been edited with since.
      if (!doc.showInNavbar) {
        await payload.update({
          collection: 'pages',
          id: doc.id,
          data: { showInNavbar: true },
        })
        console.log(`Updated "${pageData.slug}" — enabled Show in Navbar.`)
      } else {
        console.log(`Skipping "${pageData.slug}" — already exists.`)
      }
      continue
    }

    await payload.create({ collection: 'pages', data: pageData })
    console.log(`Created "${pageData.slug}" page.`)
  }
}

// Top-level await: `payload run` awaits this module's import promise and exits
// as soon as it resolves, so the seed work must finish before that happens.
await seed()
