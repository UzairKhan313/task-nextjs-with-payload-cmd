import type { ReactNode } from 'react'

type CardProps = {
  children: ReactNode
  className?: string
  noPadding?: boolean
}

export function Card({ children, className = '', noPadding = false }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950 ${
        noPadding ? '' : 'p-6'
      } ${className}`}
    >
      {children}
    </div>
  )
}
