import Link from 'next/link'

type EmptyStateProps = {
  slug: string
}

/** Friendly fallback shown when a page hasn't been created in Payload yet. */
export function EmptyState({ slug }: EmptyStateProps) {
  return (
    <div
      role="status"
      className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-xl border border-dashed border-slate-300 px-6 py-16 text-center"
    >
      <p className="text-lg font-semibold text-slate-900">No content yet</p>
      <p className="text-sm text-slate-500">
        Create a page with the slug <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">{slug}</code>{' '}
        in the Payload admin panel to see it here.
      </p>
      <Link
        href="/admin/collections/pages/create"
        className="mt-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        Open Admin Panel
      </Link>
    </div>
  )
}
