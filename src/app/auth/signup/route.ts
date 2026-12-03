import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Redirect /auth/signup → /register
export function GET(request: NextRequest) {
  return NextResponse.redirect(new URL('/register', request.url), 301)
}
