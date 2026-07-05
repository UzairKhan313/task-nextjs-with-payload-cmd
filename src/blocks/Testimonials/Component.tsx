import React from 'react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Card } from '@/components/ui/Card'
import Image from 'next/image'

export const TestimonialsBlockComponent: React.FC<any> = ({
  blockSettings,
  heading,
  testimonials,
}) => {
  return (
    <Section {...blockSettings}>
      <Container>
        {heading && (
          <Heading as="h2" size="h2" className="mb-16 text-center">
            {heading}
          </Heading>
        )}
        {testimonials && testimonials.length > 0 && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial: any, index: number) => {
              const avatarUrl = testimonial.avatar?.url
              return (
                <Card key={index} className="flex flex-col justify-between h-full">
                  <Text size="lg" className="mb-8 italic">
                    &quot;{testimonial.testimonial}&quot;
                  </Text>
                  <div className="flex items-center gap-4 mt-auto">
                    {avatarUrl ? (
                      <div className="relative h-12 w-12 overflow-hidden rounded-full border border-slate-200 dark:border-slate-800 shrink-0">
                        <Image
                          src={avatarUrl}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400 font-bold shrink-0">
                        {testimonial.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <Heading as="h4" size="h6">
                        {testimonial.name}
                      </Heading>
                      {(testimonial.position || testimonial.company) && (
                        <Text size="sm">
                          {testimonial.position}
                          {testimonial.position && testimonial.company ? ' at ' : ''}
                          {testimonial.company}
                        </Text>
                      )}
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </Container>
    </Section>
  )
}
