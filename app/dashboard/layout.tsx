import { Suspense, type ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// Note: With Next.js 16 `cacheComponents: true`, `export const dynamic = 'force-dynamic'`
// is disallowed; calling `connection()` + `supabase.auth.getUser()` forces per-request execution.
async function DashboardAuthGate({ children }: { children: ReactNode }) {
  await connection()

  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()

  if (
    error ||
    !user ||
    !adminEmail ||
    user.email?.trim().toLowerCase() !== adminEmail ||
    user.app_metadata?.role !== 'admin'
  ) {
    redirect('/login')
  }

  return <>{children}</>
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <DashboardAuthGate>{children}</DashboardAuthGate>
    </Suspense>
  )
}
