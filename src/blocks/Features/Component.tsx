import React from 'react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Card } from '@/components/ui/Card'
import * as LucideIcons from 'lucide-react'

export const FeaturesBlockComponent: React.FC<any> = ({
  blockSettings,
  heading,
  subheading,
  features,
}) => {
  return (
    <Section {...blockSettings}>
      <Container>
        {(heading || subheading) && (
          <div className="mx-auto max-w-3xl text-center mb-16">
            {heading && <Heading as="h2" size="h2" className="mb-4">{heading}</Heading>}
            {subheading && <Text size="lg">{subheading}</Text>}
          </div>
        )}
        {features && features.length > 0 && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature: any, index: number) => {
              const IconComponent = (LucideIcons as any)[feature.iconName] || LucideIcons.Zap
              return (
                <Card key={index} className="flex flex-col text-center items-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <Heading as="h3" size="h5" className="mb-2">{feature.title}</Heading>
                  {feature.description && <Text size="base">{feature.description}</Text>}
                </Card>
              )
            })}
          </div>
        )}
      </Container>
    </Section>
  )
}
