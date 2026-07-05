import React from 'react'
import { HeroBlockComponent } from './Hero/Component'
import { RichTextBlockComponent } from './RichText/Component'
import { ImageTextBlockComponent } from './ImageText/Component'
import { FeaturesBlockComponent } from './Features/Component'
import { CTABlockComponent } from './CTA/Component'
import { FAQBlockComponent } from './FAQ/Component'
import { TestimonialsBlockComponent } from './Testimonials/Component'

export const BlockRegistry: Record<string, React.FC<any>> = {
  hero: HeroBlockComponent,
  richText: RichTextBlockComponent,
  imageText: ImageTextBlockComponent,
  features: FeaturesBlockComponent,
  cta: CTABlockComponent,
  faq: FAQBlockComponent,
  testimonials: TestimonialsBlockComponent,
}

export function RenderBlocks({ blocks }: { blocks: any[] }) {
  if (!blocks || !Array.isArray(blocks) || blocks.length === 0) {
    return null
  }

  return (
    <>
      {blocks.map((block, index) => {
        const BlockComponent = BlockRegistry[block.blockType]

        if (BlockComponent) {
          return <BlockComponent key={index} {...block} />
        }

        console.warn(`Block component not found for blockType: ${block.blockType}`)
        return null
      })}
    </>
  )
}
