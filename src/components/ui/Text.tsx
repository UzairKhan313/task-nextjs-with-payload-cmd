import type { ReactNode } from 'react'

type TextProps = {
  children: ReactNode
  as?: 'p' | 'span' | 'div'
  size?: 'sm' | 'base' | 'lg' | 'xl'
  className?: string
}

export function Text({ children, as = 'p', size = 'base', className = '' }: TextProps) {
  const Component = as
  const sizeClasses: Record<string, string> = {
    sm: 'text-sm leading-6 text-slate-600 dark:text-slate-400',
    base: 'text-base leading-7 text-slate-600 dark:text-slate-400',
    lg: 'text-lg leading-8 text-slate-600 dark:text-slate-400',
    xl: 'text-xl leading-8 text-slate-600 dark:text-slate-400',
  }

  return <Component className={`${sizeClasses[size]} ${className}`}>{children}</Component>
}
