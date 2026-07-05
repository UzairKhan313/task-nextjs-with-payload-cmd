import type { Block } from 'payload'
import { sharedBlockFields } from '../sharedOptions'

export const FeaturesBlock: Block = {
  slug: 'features',
  fields: [
    ...sharedBlockFields,
    { name: 'heading', type: 'text' },
    { name: 'subheading', type: 'textarea' },
    { name: 'features', type: 'array', fields: [ { name: 'iconName', type: 'text', admin: { description: 'Lucide icon name, e.g. "Zap", "Shield"' } }, { name: 'title', type: 'text', required: true }, { name: 'description', type: 'textarea' } ] }
  ],
}
