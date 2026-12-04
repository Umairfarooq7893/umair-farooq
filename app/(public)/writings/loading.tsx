export default function WritingsLoading() {
  return (
    <main aria-busy="true" className="page-main">
      <div className="page-shell">
        <div className="grid gap-8 border-b border-[#D5C3AD]/70 pb-12 pt-4 md:grid-cols-[1.2fr_.8fr] md:items-end md:gap-16 md:pb-16">
          <div>
            <div className="h-3 w-40 animate-pulse rounded bg-[#D5C3AD]/70" />
            <div className="mt-6 h-24 max-w-2xl animate-pulse rounded bg-[#E4DED5]" />
          </div>
          <div className="h-24 animate-pulse rounded bg-[#E4DED5]" />
        </div>
        <div className="grid gap-5 pt-10 sm:pt-14">
          {[0, 1].map((card) => (
            <div
              aria-hidden="true"
              className="h-64 animate-pulse border border-[#D5C3AD]/80 bg-[#EEEAE1] p-6 sm:p-9"
              key={card}
            />
          ))}
        </div>
        <p className="sr-only" role="status">
          Loading published writings…
        </p>
      </div>
    </main>
  )
}
