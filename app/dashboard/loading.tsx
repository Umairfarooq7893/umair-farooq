export default function DashboardLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading admin dashboard"
      className="min-h-screen bg-[#f6f5f0] px-5 py-7 text-[#1e1d1b] sm:px-8 sm:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="h-24 animate-pulse rounded-2xl border border-white/80 bg-white/75" />
        <div className="py-12 sm:py-16">
          <div className="h-3 w-32 animate-pulse rounded bg-[#d5c3ad]/70" />
          <div className="mt-4 h-12 max-w-md animate-pulse rounded bg-[#e4ded5]" />
        </div>
        <div className="space-y-12">
          {[0, 1].map((section) => (
            <section aria-hidden="true" className="space-y-4" key={section}>
              <div className="h-10 w-56 animate-pulse rounded bg-[#e4ded5]" />
              <div className="grid gap-4 lg:grid-cols-2">
                {[0, 1].map((card) => (
                  <div
                    className="h-48 animate-pulse rounded-2xl border border-[#e4ded5] bg-[#fbfaf7]"
                    key={card}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="sr-only" role="status">
          Loading dashboard data…
        </p>
      </div>
    </main>
  )
}
