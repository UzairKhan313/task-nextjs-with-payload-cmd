import React from 'react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import Image from 'next/image'

export const HeroBlockComponent: React.FC<any> = ({
  blockSettings,
  heading,
  subheading,
  backgroundImage,
  ctaButtonText,
  ctaButtonLink,
}) => {
  const imageUrl = backgroundImage?.url
  return (
    <Section {...blockSettings} className="relative overflow-hidden">
      {imageUrl && (
        <div className="absolute inset-0 z-0">
          <Image src={imageUrl} alt={backgroundImage.alt || 'Background'} fill className="object-cover opacity-20 dark:opacity-10" />
        </div>
      )}
      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <Heading as="h1" size="h1" className="mb-6">{heading}</Heading>
          {subheading && <Text size="xl" className="mb-10">{subheading}</Text>}
          {ctaButtonText && ctaButtonLink && (
            <Button href={ctaButtonLink} size="lg">{ctaButtonText}</Button>
          )}
        </div>
      </Container>
    </Section>
  )
}
