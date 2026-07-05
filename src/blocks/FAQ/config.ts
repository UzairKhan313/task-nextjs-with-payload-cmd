import type { Block } from 'payload'
import { sharedBlockFields } from '../sharedOptions'

export const FAQBlock: Block = {
  slug: 'faq',
  fields: [
    ...sharedBlockFields,
    { name: 'heading', type: 'text' },
    { name: 'faqs', type: 'array', fields: [ { name: 'question', type: 'text', required: true }, { name: 'answer', type: 'textarea', required: true } ] }
  ],
}
