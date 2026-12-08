import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { isAuthorizedAdmin } from '@/lib/supabase/admin'

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value)
          })

          supabaseResponse = NextResponse.next({ request })

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options)
          })

          Object.entries(headers).forEach(([name, value]) => {
            supabaseResponse.headers.set(name, value)
          })
        },
      },
    }
  )

  const pathname = request.nextUrl.pathname
  const isDashboardRoute =
    pathname === '/dashboard' || pathname.startsWith('/dashboard/')

  if (isDashboardRoute) {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser()

    if (error || !isAuthorizedAdmin(user)) {
      const loginUrl = new URL('/login', request.url)
      const redirectResponse = NextResponse.redirect(loginUrl)

      supabaseResponse.cookies.getAll().forEach((cookie) => {
        redirectResponse.cookies.set(cookie)
      })
      redirectResponse.headers.set('Cache-Control', 'private, no-store, max-age=0')
      return redirectResponse
    }

    supabaseResponse.headers.set('Cache-Control', 'private, no-store, max-age=0')
    return supabaseResponse
  }

  await supabase.auth.getClaims()

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
