'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')
    setIsSubmitting(true)

    try {
      const { error } = await createClient().auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (error) {
        setErrorMessage(error.message)
        return
      }

      router.push('/dashboard')
    } catch (submissionError) {
      setErrorMessage(
        submissionError instanceof Error
          ? submissionError.message
          : 'Unable to sign in right now. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f6f5f0] px-5 py-12 text-[#1e1d1b] sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#dce8ef]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-28 h-96 w-96 rounded-full bg-[#eadfce]/70 blur-3xl"
      />

      <section className="relative w-full max-w-md rounded-[28px] border border-white/80 bg-white/85 p-7 shadow-[0_28px_80px_rgba(61,53,43,0.12)] backdrop-blur sm:p-10">
        <header className="mb-9">
          <div className="mb-8 flex items-center justify-between">
            <Link
              href="/"
              aria-label="Umair Farooq home"
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d5c3ad]/70 bg-[#f6f5f0] font-serif text-lg font-semibold tracking-[-0.08em] text-[#40382f] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              UF
            </Link>
            <span className="rounded-full border border-[#e4ded5] bg-[#fbfaf7] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6d685f]">
              Admin portal
            </span>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#8b7052]">
            Welcome back
          </p>
          <h1 className="font-serif text-4xl leading-tight tracking-[-0.055em] sm:text-[2.7rem]">
            Sign in to continue
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#6d685f]">
            Enter your administrator credentials to access the dashboard.
          </p>
        </header>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label
              className="block text-sm font-medium text-[#403c36]"
              htmlFor="email"
            >
              Email address
            </label>
            <input
              autoComplete="email"
              className="h-12 w-full rounded-xl border border-[#d8d1c7] bg-[#fbfaf7] px-4 text-sm text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:cursor-not-allowed disabled:opacity-60"
              id="email"
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              type="email"
              value={email}
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <label
              className="block text-sm font-medium text-[#403c36]"
              htmlFor="password"
            >
              Password
            </label>
            <input
              autoComplete="current-password"
              className="h-12 w-full rounded-xl border border-[#d8d1c7] bg-[#fbfaf7] px-4 text-sm text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:cursor-not-allowed disabled:opacity-60"
              id="password"
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
              type="password"
              value={password}
              disabled={isSubmitting}
            />
          </div>

          {errorMessage && (
            <p
              aria-live="polite"
              className="rounded-xl border border-[#e7c5c0] bg-[#fff5f3] px-4 py-3 text-sm leading-5 text-[#8d342c]"
              role="alert"
            >
              {errorMessage}
            </p>
          )}

          <button
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#263b49] bg-[#263b49] px-5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(38,59,73,0.18)] transition hover:-translate-y-0.5 hover:bg-[#1e303c] hover:shadow-[0_12px_24px_rgba(38,59,73,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7893a3] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting && (
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
            )}
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <footer className="mt-8 border-t border-[#eee9e1] pt-5 text-center">
          <Link
            className="text-sm text-[#6d685f] transition hover:text-[#1e1d1b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c8161]"
            href="/"
          >
            Return to the main site
          </Link>
        </footer>
      </section>
    </main>
  )
}
