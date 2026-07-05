import type { ReactNode } from 'react'

type HeadingProps = {
  children: ReactNode
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  size?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  className?: string
}

export function Heading({ children, as = 'h2', size, className = '' }: HeadingProps) {
  const Component = as
  const sizeClasses: Record<string, string> = {
    h1: 'text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-slate-900 dark:text-white',
    h2: 'text-3xl font-bold tracking-tight sm:text-4xl text-slate-900 dark:text-white',
    h3: 'text-2xl font-bold tracking-tight sm:text-3xl text-slate-900 dark:text-white',
    h4: 'text-xl font-bold tracking-tight sm:text-2xl text-slate-900 dark:text-white',
    h5: 'text-lg font-bold tracking-tight sm:text-xl text-slate-900 dark:text-white',
    h6: 'text-base font-semibold tracking-tight text-slate-900 dark:text-white',
  }

  const sizeClass = size ? sizeClasses[size] : sizeClasses[as]

  return <Component className={`${sizeClass} ${className}`}>{children}</Component>
}
