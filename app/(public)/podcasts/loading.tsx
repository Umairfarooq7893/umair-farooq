export default function PodcastsLoading() {
  return (
    <main aria-busy="true" className="page-main">
      <div className="page-shell">
        <div className="border-b border-[#D8D0C4] pb-10 sm:pb-12 lg:pb-14">
          <div className="h-3 w-44 animate-pulse rounded bg-[#D5C3AD]/70" />
          <div className="mt-6 h-24 max-w-3xl animate-pulse rounded bg-[#E4DED5]" />
        </div>
        <div className="mt-14 grid gap-5 sm:mt-16 lg:mt-20">
          {[0, 1].map((card) => (
            <div
              aria-hidden="true"
              className="h-64 animate-pulse border border-[#D8D0C4] bg-[#EEEAE2] p-6 sm:p-8"
              key={card}
            />
          ))}
        </div>
        <p className="sr-only" role="status">
          Loading published podcasts...
        </p>
      </div>
    </main>
  )
}
