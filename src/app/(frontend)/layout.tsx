import React from 'react'

import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { getNavPages } from '@/lib/getNavPages'
import { getSiteConfig } from '@/lib/getSiteConfig'
import './styles.css'

export const metadata = {
  description: 'Pages managed in Payload CMS, rendered by Next.js.',
  title: 'Payload Next.js Site',
}

// Re-fetch nav links on every request so toggling "Show in Navbar" in the
// admin panel is reflected immediately, even after `next build`.
export const revalidate = 0

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  const navLinks = await getNavPages()
  const siteConfig = await getSiteConfig()

  const combinedNavLinks = [
    ...navLinks,
    ...(siteConfig?.navbar?.links?.map((link: any) => ({ href: link.href, label: link.label })) || [])
  ]

  return (
    <html lang="en" style={{ colorScheme: 'light' }}>
      <body
        className="flex min-h-screen flex-col bg-white text-slate-900"
        suppressHydrationWarning
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar links={combinedNavLinks} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer siteConfig={siteConfig} />
      </body>
    </html>
  )
}
