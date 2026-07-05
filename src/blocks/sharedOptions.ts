import type { Field } from 'payload'

export const sharedBlockFields: Field[] = [
  {
    name: 'blockSettings',
    type: 'group',
    admin: {
      description: 'Appearance settings for this block.',
    },
    fields: [
      {
        name: 'backgroundStyle',
        type: 'select',
        defaultValue: 'default',
        options: [
          { label: 'Default', value: 'default' },
          { label: 'Muted', value: 'muted' },
          { label: 'Accent', value: 'accent' },
        ],
      },
      {
        name: 'containerWidth',
        type: 'select',
        defaultValue: 'default',
        options: [
          { label: 'Default', value: 'default' },
          { label: 'Wide', value: 'wide' },
          { label: 'Full', value: 'full' },
        ],
      },
      {
        name: 'topSpacing',
        type: 'select',
        defaultValue: 'default',
        options: [
          { label: 'None', value: 'none' },
          { label: 'Small', value: 'sm' },
          { label: 'Default', value: 'default' },
          { label: 'Large', value: 'lg' },
        ],
      },
      {
        name: 'bottomSpacing',
        type: 'select',
        defaultValue: 'default',
        options: [
          { label: 'None', value: 'none' },
          { label: 'Small', value: 'sm' },
          { label: 'Default', value: 'default' },
          { label: 'Large', value: 'lg' },
        ],
      },
    ],
  },
]
