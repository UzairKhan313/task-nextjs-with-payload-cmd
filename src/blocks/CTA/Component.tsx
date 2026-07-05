import React from 'react'

import { Section } from '@/components/ui/Section'
import { Container } from '@/components/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'

export const CTABlockComponent: React.FC<any> = ({
  blockSettings,
  heading,
  description,
  buttonText,
  buttonLink,
}) => {
  return (
    <Section {...blockSettings}>
      <Container>
        <div className="rounded-2xl bg-indigo-600 px-6 py-16 text-center shadow-xl sm:p-16 dark:bg-indigo-500">
          <div className="mx-auto max-w-2xl">
            <Heading as="h2" size="h2" className="mb-4 text-white dark:text-white">
              {heading}
            </Heading>
            {description && (
              <Text size="lg" className="mb-8 text-indigo-100">
                {description}
              </Text>
            )}
            {buttonText && buttonLink && (
              <Button href={buttonLink} size="lg" variant="secondary">
                {buttonText}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </Section>
  )
}
