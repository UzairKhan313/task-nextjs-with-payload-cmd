import type { CollectionConfig } from 'payload'
import { HeroBlock } from '../blocks/Hero/config'
import { RichTextBlock } from '../blocks/RichText/config'
import { ImageTextBlock } from '../blocks/ImageText/config'
import { FeaturesBlock } from '../blocks/Features/config'
import { CTABlock } from '../blocks/CTA/config'
import { FAQBlock } from '../blocks/FAQ/config'
import { TestimonialsBlock } from '../blocks/Testimonials/config'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'showInNavbar', 'updatedAt'],
  },
  // Home/About are fetched by slug from the frontend, so let anyone read published pages.
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description: 'Used in the URL, e.g. "home" or "about". Must be unique.',
      },
    },
    {
      name: 'blocks',
      type: 'blocks',
      blocks: [
        HeroBlock,
        RichTextBlock,
        ImageTextBlock,
        FeaturesBlock,
        CTABlock,
        FAQBlock,
        TestimonialsBlock,
      ],
      admin: {
        description: 'Add blocks to build the page layout.',
      },
    },
    {
      name: 'content',
      type: 'richText',
      admin: {
        description: 'Legacy content field. If blocks are present, they will override this field.',
      },
    },
    {
      name: 'showInNavbar',
      type: 'checkbox',
      label: 'Show in Navbar',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'When checked, this page appears as a link in the site navigation.',
      },
    },
    {
      name: 'metaTitle',
      type: 'text',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'metaImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
