'use server'

import { redirect } from 'next/navigation'
import { requireAdmin } from '@/lib/supabase/admin'

export async function logout() {
  const { supabase } = await requireAdmin()

  const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' })

  if (signOutError) {
    throw new Error(signOutError.message)
  }

  redirect('/login')
}
