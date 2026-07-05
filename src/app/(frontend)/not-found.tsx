import Link from 'next/link'

import { Container } from '@/components/Container'

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-3 py-24 text-center">
      <p className="text-sm font-semibold tracking-wide text-indigo-600 uppercase">404</p>
      <h1 className="text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="max-w-sm text-slate-500">
        The page you&rsquo;re looking for doesn&rsquo;t exist yet, or its slug doesn&rsquo;t match any page in the CMS.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        Back to Home
      </Link>
    </Container>
  )
}
