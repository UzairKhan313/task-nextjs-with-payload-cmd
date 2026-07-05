import type { Block } from 'payload'
import { sharedBlockFields } from '../sharedOptions'

export const CTABlock: Block = {
  slug: 'cta',
  fields: [
    ...sharedBlockFields,
    { name: 'heading', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
    { name: 'buttonText', type: 'text', required: true },
    { name: 'buttonLink', type: 'text', required: true },
  ],
}
