type PageHeroProps = {
  title: string
}

/** Section heading used at the top of every CMS-driven page. */
export function PageHero({ title }: PageHeroProps) {
  return (
    <div className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {title}
        </h1>
      </div>
    </div>
  )
}
