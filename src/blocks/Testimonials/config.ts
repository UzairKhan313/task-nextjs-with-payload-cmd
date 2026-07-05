import type { Block } from 'payload'
import { sharedBlockFields } from '../sharedOptions'

export const TestimonialsBlock: Block = {
  slug: 'testimonials',
  fields: [
    ...sharedBlockFields,
    { name: 'heading', type: 'text' },
    { name: 'testimonials', type: 'array', fields: [ { name: 'name', type: 'text', required: true }, { name: 'position', type: 'text' }, { name: 'company', type: 'text' }, { name: 'avatar', type: 'upload', relationTo: 'media' }, { name: 'testimonial', type: 'textarea', required: true } ] }
  ],
}
