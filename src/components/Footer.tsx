import { Container } from '@/components/Container'
import type { SiteConfig } from '@/payload-types'
import Link from 'next/link'

type FooterProps = {
  siteConfig: SiteConfig | null
}

export function Footer({ siteConfig }: FooterProps) {
  const year = new Date().getFullYear()
  const companyName = siteConfig?.footer?.companyName || 'PayloadCMS Demo'

  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-12 text-sm text-slate-500 dark:text-slate-400">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <p>&copy; {year} {companyName}. All rights reserved.</p>
            <p>Built with Next.js &amp; Payload CMS</p>
          </div>
          
          {siteConfig?.footer?.links && siteConfig.footer.links.length > 0 && (
            <div className="flex gap-4">
              {siteConfig.footer.links.map((link: any, i: number) => (
                <Link key={i} href={link.href} className="hover:text-slate-900 dark:hover:text-slate-50 transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          {siteConfig?.footer?.socialLinks && siteConfig.footer.socialLinks.length > 0 && (
            <div className="flex gap-4">
              {siteConfig.footer.socialLinks.map((link: any, i: number) => (
                <a key={i} href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 dark:hover:text-slate-50 transition-colors">
                  {link.platform}
                </a>
              ))}
            </div>
          )}
        </div>
      </Container>
    </footer>
  )
}
