import type { ReactNode } from 'react'

type SectionProps = {
  children: ReactNode
  className?: string
  backgroundStyle?: 'default' | 'muted' | 'accent' | string
  topSpacing?: 'none' | 'sm' | 'default' | 'lg' | string
  bottomSpacing?: 'none' | 'sm' | 'default' | 'lg' | string
}

export function Section({
  children,
  className = '',
  backgroundStyle = 'default',
  topSpacing = 'default',
  bottomSpacing = 'default',
}: SectionProps) {
  const bgClasses: Record<string, string> = {
    default: 'bg-white dark:bg-slate-950',
    muted: 'bg-slate-50 dark:bg-slate-900',
    accent: 'bg-indigo-50 dark:bg-indigo-950/30',
  }

  const topClasses: Record<string, string> = {
    none: 'pt-0',
    sm: 'pt-8 sm:pt-12',
    default: 'pt-16 sm:pt-24',
    lg: 'pt-24 sm:pt-32',
  }

  const bottomClasses: Record<string, string> = {
    none: 'pb-0',
    sm: 'pb-8 sm:pb-12',
    default: 'pb-16 sm:pb-24',
    lg: 'pb-24 sm:pb-32',
  }

  const bgClass = bgClasses[backgroundStyle] || bgClasses.default
  const topClass = topClasses[topSpacing] || topClasses.default
  const bottomClass = bottomClasses[bottomSpacing] || bottomClasses.default

  return (
    <section className={`${bgClass} ${topClass} ${bottomClass} ${className}`}>
      {children}
    </section>
  )
}
