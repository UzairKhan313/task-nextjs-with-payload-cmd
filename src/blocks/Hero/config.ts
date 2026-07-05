import type { Block } from 'payload'
import { sharedBlockFields } from '../sharedOptions'

export const HeroBlock: Block = {
  slug: 'hero',
  fields: [
    ...sharedBlockFields,
    { name: 'heading', type: 'text', required: true },
    { name: 'subheading', type: 'textarea' },
    { name: 'backgroundImage', type: 'upload', relationTo: 'media' },
    { name: 'ctaButtonText', type: 'text' },
    { name: 'ctaButtonLink', type: 'text' },
  ],
}
