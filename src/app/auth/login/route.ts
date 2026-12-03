import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Redirect legacy /auth/login links → /login
export function GET(request: NextRequest) {
  const url = new URL('/login', request.url)
  const redirectTo = new URL(request.url).searchParams.get('redirectTo')
  if (redirectTo) url.searchParams.set('redirectTo', redirectTo)
  return NextResponse.redirect(url, 301)
}
