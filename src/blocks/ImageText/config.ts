import type { Block } from 'payload'
import { sharedBlockFields } from '../sharedOptions'

export const ImageTextBlock: Block = {
  slug: 'imageText',
  fields: [
    ...sharedBlockFields,
    { name: 'heading', type: 'text' },
    { name: 'content', type: 'richText' },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'imagePosition', type: 'select', defaultValue: 'right', options: [{ label: 'Left', value: 'left' }, { label: 'Right', value: 'right' }] },
  ],
}
