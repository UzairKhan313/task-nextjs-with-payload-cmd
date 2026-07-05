import type { Block } from 'payload'
import { sharedBlockFields } from '../sharedOptions'

export const RichTextBlock: Block = {
  slug: 'richText',
  fields: [
    ...sharedBlockFields,
    { name: 'content', type: 'richText', required: true },
  ],
}
