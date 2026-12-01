import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/profile'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      // Redirect to the requested page, keeping within the same origin.
      const redirectUrl = next.startsWith('/') ? `${origin}${next}` : origin
      return NextResponse.redirect(redirectUrl)
    }
  }

  // Something went wrong; send the user back to login with an error flag.
  return NextResponse.redirect(`${origin}/auth/login?error=auth_callback_failed`)
}
