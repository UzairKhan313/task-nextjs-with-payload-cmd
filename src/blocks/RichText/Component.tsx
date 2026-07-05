import React from 'react'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/Container'
import { RichTextRenderer } from '@/components/RichTextRenderer'

export const RichTextBlockComponent: React.FC<any> = ({
  blockSettings,
  content,
}) => {
  return (
    <Section {...blockSettings}>
      <Container>
        <div className="mx-auto max-w-3xl">
          <RichTextRenderer content={content} />
        </div>
      </Container>
    </Section>
  )
}
