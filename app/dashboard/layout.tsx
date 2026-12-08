import { Suspense, type ReactNode } from 'react'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/admin'

async function DashboardAuthGate({ children }: { children: ReactNode }) {
  await connection()
  await requireAdmin()
  return <>{children}</>
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <DashboardAuthGate>{children}</DashboardAuthGate>
    </Suspense>
  )
}
