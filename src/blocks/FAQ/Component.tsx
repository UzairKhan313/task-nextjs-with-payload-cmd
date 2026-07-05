'use client'
import React, { useState } from 'react'

import { Section } from '@/components/ui/Section'
import { Container } from '@/components/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { ChevronDown } from 'lucide-react'

export const FAQBlockComponent: React.FC<any> = ({ blockSettings, heading, faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <Section {...blockSettings}>
      <Container>
        <div className="mx-auto max-w-3xl">
          {heading && (
            <Heading as="h2" size="h2" className="mb-10 text-center">
              {heading}
            </Heading>
          )}
          {faqs && faqs.length > 0 && (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {faqs.map((faq: any, index: number) => {
                const isOpen = openIndex === index
                return (
                  <div key={index} className="py-6">
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
                      aria-expanded={isOpen}
                    >
                      <Heading as="h3" size="h5">
                        {faq.question}
                      </Heading>
                      <ChevronDown
                        className={`h-5 w-5 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="mt-4 pr-12">
                        <Text size="base">{faq.answer}</Text>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}
