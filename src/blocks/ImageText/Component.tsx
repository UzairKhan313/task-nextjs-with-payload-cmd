import React from 'react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/Container'
import { Heading } from '@/components/ui/Heading'
import { RichTextRenderer } from '@/components/RichTextRenderer'
import Image from 'next/image'

export const ImageTextBlockComponent: React.FC<any> = ({
  blockSettings,
  heading,
  content,
  image,
  imagePosition = 'right',
}) => {
  const imageUrl = image?.url
  return (
    <Section {...blockSettings}>
      <Container>
        <div className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-2`}>
          <div className={`${imagePosition === 'left' ? 'lg:order-2' : ''}`}>
            {heading && (
              <Heading as="h2" size="h2" className="mb-6">
                {heading}
              </Heading>
            )}
            {content && <RichTextRenderer content={content} />}
          </div>
          <div className={`${imagePosition === 'left' ? 'lg:order-1' : ''}`}>
            {imageUrl && (
              <div className="relative aspect-4/3 overflow-hidden rounded-xl shadow-lg">
                <Image src={imageUrl} alt={image?.alt || 'Image'} fill className="object-cover" />
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  )
}
