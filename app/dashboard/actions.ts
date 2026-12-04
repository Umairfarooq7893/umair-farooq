'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function logout() {
  const supabase = await createClient()
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError || !user) {
    redirect('/login')
  }

  const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' })

  if (signOutError) {
    throw new Error(signOutError.message)
  }

  redirect('/login')
}
