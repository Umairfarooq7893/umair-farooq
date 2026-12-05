import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function requireAdmin() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  if (!adminEmail) {
    throw new Error('ADMIN_EMAIL is not configured.')
  }

  if (
    user.email?.trim().toLowerCase() !== adminEmail ||
    user.app_metadata.role !== 'admin'
  ) {
    redirect('/')
  }

  return { supabase, user }
}
