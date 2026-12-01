'use client'

import { createBrowserClient } from '@supabase/ssr'
import type { Database } from './types'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

function isConfigured(): boolean {
  return (
    url.length > 0 &&
    anonKey.length > 0 &&
    !url.includes('placeholder') &&
    !anonKey.includes('placeholder')
  )
}

export function createClient() {
  if (!isConfigured()) {
    if (typeof window !== 'undefined') {
      console.warn(
        '[Supabase] NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY is missing or contains a placeholder. ' +
          'Auth features are disabled until you set these env vars.',
      )
    }
    return null
  }
  return createBrowserClient<Database>(url, anonKey)
}
