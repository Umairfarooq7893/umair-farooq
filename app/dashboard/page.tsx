import Link from 'next/link'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/admin'
import { logout } from './actions'

function formatLabel(value: string | null | undefined) {
  if (!value) return 'Not specified'

  return value
    .replaceAll('-', ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function formatTimestamp(value: string | null | undefined) {
  if (!value) return 'Date unavailable'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'

  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

function EmptyState({ children }: { children: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#d8d1c7] bg-white/55 px-6 py-10 text-center">
      <p className="font-serif text-xl tracking-[-0.03em] text-[#403c36]">
        {children}
      </p>
      <p className="mt-2 text-sm text-[#81796e]">
        New submissions will appear here.
      </p>
    </div>
  )
}

export default async function DashboardPage() {
  await connection()

  const { supabase, user } = await requireAdmin()

  const [bookingsResult, enquiriesResult] = await Promise.all([
    supabase
      .from('bookings')
      .select('id, full_name, email, request_type, topic, created_at')
      .order('created_at', { ascending: false }),
    supabase
      .from('contact_enquiries')
      .select('id, full_name, email, subject, enquiry_type, message, created_at')
      .order('created_at', { ascending: false }),
  ])

  const bookings = bookingsResult.data ?? []
  const enquiries = enquiriesResult.data ?? []

  return (
    <main className="min-h-screen bg-[#f6f5f0] px-5 py-7 text-[#1e1d1b] sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-5 rounded-2xl border border-white/80 bg-white/75 p-5 shadow-[0_8px_28px_rgba(61,53,43,0.06)] backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-4">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#d5c3ad]/70 bg-[#f6f5f0] font-serif text-lg font-semibold tracking-[-0.08em] text-[#40382f]"
            >
              UF
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#8b7052]">
                Umair Farooq
              </p>
              <p className="mt-1 text-sm text-[#6d685f]">Admin workspace</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <div className="min-w-0 sm:text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8a8379]">
                Signed in as
              </p>
              <p className="mt-1 break-all text-sm font-medium text-[#403c36]">
                {user.email ?? 'No email associated'}
              </p>
            </div>
            <form action={logout}>
              <button
                className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-[#d8d1c7] bg-[#fbfaf7] px-4 text-sm font-semibold text-[#403c36] transition hover:border-[#b89b7a] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c8161] sm:w-auto"
                type="submit"
              >
                Log Out
              </button>
            </form>
          </div>
        </header>

        <section className="pb-8 pt-12 sm:pb-10 sm:pt-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#8b7052]">
            Admin workspace
          </p>
          <h1 className="font-serif text-5xl leading-none tracking-[-0.065em] sm:text-6xl">
            Admin Dashboard
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#6d685f] sm:text-base">
            Review recent booking requests and contact enquiries from your public
            website.
          </p>
        </section>

        <div className="space-y-12 pb-12 sm:space-y-16">
          <section aria-labelledby="recent-bookings-title">
            <div className="mb-5 flex flex-col gap-3 border-b border-[#d5c3ad]/75 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-[#80674f]">Requests</p>
                <h2
                  className="mt-2 font-serif text-3xl tracking-[-0.045em] sm:text-4xl"
                  id="recent-bookings-title"
                >
                  Recent Bookings
                </h2>
              </div>
              <span className="w-fit rounded-full border border-[#e4ded5] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#6d685f]">
                {bookings.length} {bookings.length === 1 ? 'request' : 'requests'}
              </span>
            </div>

            {bookingsResult.error ? (
              <p
                className="rounded-xl border border-[#e7c5c0] bg-[#fff5f3] px-4 py-3 text-sm text-[#8d342c]"
                role="alert"
              >
                Bookings could not be loaded. Check the table’s read permissions.
              </p>
            ) : bookings.length === 0 ? (
              <EmptyState>No booking requests yet</EmptyState>
            ) : (
              <div className="grid gap-4 lg:grid-cols-2">
                {bookings.map((booking, index) => (
                  <article
                    className="rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 shadow-[0_4px_16px_rgba(61,53,43,0.04)] sm:p-6"
                    data-record-id={booking.id}
                    key={booking.id ?? `${booking.created_at}-${index}`}
                  >
                    <header className="flex items-start justify-between gap-4 border-b border-[#eee9e1] pb-4">
                      <div className="min-w-0">
                        <h3 className="break-words font-serif text-xl tracking-[-0.035em] text-[#292722]">
                          {booking.full_name || 'Name not provided'}
                        </h3>
                        <p className="mt-1 break-all text-sm text-[#6d685f]">
                          {booking.email || 'Email not provided'}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-full border border-[#d5c3ad]/70 bg-[#f6f1e9] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6b543b]">
                          {formatLabel(booking.request_type)}
                        </span>
                      </div>
                    </header>

                    <div className="py-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8a8379]">
                        Topic / Purpose
                      </p>
                      <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-[#403c36]">
                        {booking.topic || 'No topic provided'}
                      </p>
                    </div>

                    <footer className="border-t border-[#eee9e1] pt-3 text-xs text-[#81796e]">
                      Received {formatTimestamp(booking.created_at)}
                    </footer>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section aria-labelledby="recent-enquiries-title">
            <div className="mb-5 flex flex-col gap-3 border-b border-[#d5c3ad]/75 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-[#80674f]">Messages</p>
                <h2
                  className="mt-2 font-serif text-3xl tracking-[-0.045em] sm:text-4xl"
                  id="recent-enquiries-title"
                >
                  Recent Enquiries
                </h2>
              </div>
              <span className="w-fit rounded-full border border-[#e4ded5] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#6d685f]">
                {enquiries.length} {enquiries.length === 1 ? 'message' : 'messages'}
              </span>
            </div>

            {enquiriesResult.error ? (
              <p
                className="rounded-xl border border-[#e7c5c0] bg-[#fff5f3] px-4 py-3 text-sm text-[#8d342c]"
                role="alert"
              >
                Enquiries could not be loaded. Check the table’s read permissions.
              </p>
            ) : enquiries.length === 0 ? (
              <EmptyState>No contact enquiries yet</EmptyState>
            ) : (
              <div className="grid gap-4 lg:grid-cols-2">
                {enquiries.map((enquiry, index) => (
                  <article
                    className="rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 shadow-[0_4px_16px_rgba(61,53,43,0.04)] sm:p-6"
                    data-record-id={enquiry.id}
                    key={enquiry.id ?? `${enquiry.created_at}-${index}`}
                  >
                    <header className="flex items-start justify-between gap-4 border-b border-[#eee9e1] pb-4">
                      <div className="min-w-0">
                        <h3 className="break-words font-serif text-xl tracking-[-0.035em] text-[#292722]">
                          {enquiry.full_name || 'Name not provided'}
                        </h3>
                        <p className="mt-1 break-all text-sm text-[#6d685f]">
                          {enquiry.email || 'Email not provided'}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {enquiry.enquiry_type ? (
                          <span className="rounded-full border border-[#d5c3ad]/70 bg-[#f6f1e9] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6b543b]">
                            {formatLabel(enquiry.enquiry_type)}
                          </span>
                        ) : null}
                      </div>
                    </header>

                    {enquiry.subject ? (
                      <p className="mt-4 text-sm font-semibold text-[#403c36]">
                        {enquiry.subject}
                      </p>
                    ) : null}
                    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-[#5f5a52]">
                      {enquiry.message || 'No message provided'}
                    </p>

                    <footer className="mt-4 border-t border-[#eee9e1] pt-3 text-xs text-[#81796e]">
                      Received {formatTimestamp(enquiry.created_at)}
                    </footer>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section aria-labelledby="publishing-tools-title">
            <div className="mb-5 border-b border-[#d5c3ad]/75 pb-4">
              <p className="eyebrow text-[#80674f]">Content</p>
              <h2
                className="mt-2 font-serif text-3xl tracking-[-0.045em] sm:text-4xl"
                id="publishing-tools-title"
              >
                Publishing Tools
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                className="group flex min-h-40 items-start justify-between gap-4 rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 transition hover:border-[#cdb99f] hover:bg-white sm:p-6"
                href="/dashboard/faqs"
              >
                <div>
                  <h3 className="font-serif text-xl tracking-[-0.035em] text-[#292722]">
                    Manage FAQs
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#6d685f]">
                    Add, order, and remove answers on your public FAQ page.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#d5c3ad]/70 bg-[#f6f1e9] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6b543b] transition group-hover:bg-[#efe5d6]">
                  Open editor
                </span>
              </Link>

              <Link
                className="group flex min-h-40 items-start justify-between gap-4 rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 transition hover:border-[#cdb99f] hover:bg-white sm:p-6"
                href="/dashboard/biography"
              >
                <div>
                  <h3 className="font-serif text-xl tracking-[-0.035em] text-[#292722]">
                    Manage Biography
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#6d685f]">
                    Edit your public story and manage its photography.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#d5c3ad]/70 bg-[#f6f1e9] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6b543b] transition group-hover:bg-[#efe5d6]">
                  Open editor
                </span>
              </Link>

              <Link
                className="group flex min-h-40 items-start justify-between gap-4 rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 transition hover:border-[#cdb99f] hover:bg-white sm:p-6"
                href="/dashboard/writings"
              >
                <div>
                  <h3 className="font-serif text-xl tracking-[-0.035em] text-[#292722]">
                    Manage Writings
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#6d685f]">
                    Create and publish articles and essays.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#d5c3ad]/70 bg-[#f6f1e9] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6b543b] transition group-hover:bg-[#efe5d6]">
                  Open editor
                </span>
              </Link>

              <Link
                className="group flex min-h-40 items-start justify-between gap-4 rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 transition hover:border-[#cdb99f] hover:bg-white sm:p-6"
                href="/dashboard/podcasts"
              >
                <div>
                  <h3 className="font-serif text-xl tracking-[-0.035em] text-[#292722]">
                    Manage Podcasts
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#6d685f]">
                    Add podcasts and publish them to the public library.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#d5c3ad]/70 bg-[#f6f1e9] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6b543b] transition group-hover:bg-[#efe5d6]">
                  Open editor
                </span>
              </Link>

              <Link
                className="group flex min-h-40 items-start justify-between gap-4 rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 transition hover:border-[#cdb99f] hover:bg-white sm:p-6"
                href="/dashboard/reels"
              >
                <div>
                  <h3 className="font-serif text-xl tracking-[-0.035em] text-[#292722]">
                    Manage Instagram Reels
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#6d685f]">
                    Add Reels and publish them to your public highlights.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#d5c3ad]/70 bg-[#f6f1e9] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6b543b] transition group-hover:bg-[#efe5d6]">
                  Open editor
                </span>
              </Link>

              <Link
                className="group flex min-h-40 items-start justify-between gap-4 rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 transition hover:border-[#cdb99f] hover:bg-white sm:p-6"
                href="/dashboard/quotes"
              >
                <div>
                  <h3 className="font-serif text-xl tracking-[-0.035em] text-[#292722]">
                    Manage Quotes
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#6d685f]">
                    Add and remove philosophical quotes on your public Quotes page.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#d5c3ad]/70 bg-[#f6f1e9] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6b543b] transition group-hover:bg-[#efe5d6]">
                  Open editor
                </span>
              </Link>

              <Link
                className="group flex min-h-40 items-start justify-between gap-4 rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 transition hover:border-[#cdb99f] hover:bg-white sm:p-6"
                href="/dashboard/timeline"
              >
                <div>
                  <h3 className="font-serif text-xl tracking-[-0.035em] text-[#292722]">
                    Manage Timeline
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#6d685f]">
                    Add, order, and remove milestones on your public About page.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#d5c3ad]/70 bg-[#f6f1e9] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6b543b] transition group-hover:bg-[#efe5d6]">
                  Open editor
                </span>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
