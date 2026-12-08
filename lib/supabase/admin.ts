import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

type AdminCandidate = {
  email?: string | null
  app_metadata?: Record<string, unknown> | null
}

export function isAuthorizedAdmin(user: AdminCandidate | null | undefined) {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  if (!adminEmail || !user) {
    return false
  }

  return (
    user.email?.trim().toLowerCase() === adminEmail &&
    user.app_metadata?.role === 'admin'
  )
}

export async function requireAdmin() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user || !isAuthorizedAdmin(user)) {
    redirect('/login')
  }

  return { supabase, user }
}
