'use client'

import { useState } from 'react'
import Link from 'next/link'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/client'

const schema = z.object({
  email: z.string().email('Enter a valid email address.'),
})

export default function ForgotPasswordPage() {
  const supabase = createClient()

  const [email, setEmail] = useState('')
  const [fieldError, setFieldError] = useState('')
  const [authError, setAuthError] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  if (!supabase) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-stone-900 dark:text-white mb-4">Reset password</h1>
        <p className="text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg p-4 text-sm">
          Sign-in not configured. Add Supabase env vars to enable accounts.
        </p>
      </div>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFieldError('')
    setAuthError('')

    const result = schema.safeParse({ email })
    if (!result.success) {
      setFieldError(result.error.issues[0].message)
      return
    }

    setLoading(true)
    try {
      const { error } = await supabase!.auth.resetPasswordForEmail(result.data.email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      })
      if (error) {
        setAuthError(error.message)
      } else {
        setSent(true)
      }
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-stone-900 dark:text-white mb-4">Email sent</h1>
        <p className="text-stone-600 dark:text-stone-300 text-sm">
          If <strong>{email}</strong> is registered, you will receive a reset link shortly.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-block text-sm text-green-700 dark:text-green-400 hover:underline"
        >
          Back to sign in
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-900 dark:text-white mb-2">Reset password</h1>
      <p className="text-stone-500 dark:text-stone-400 text-sm mb-6">
        Enter your email and we will send you a reset link.
      </p>

      {authError && (
        <div role="alert" className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm">
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-describedby={fieldError ? 'email-error' : undefined}
            className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 px-3 py-2 text-stone-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
          />
          {fieldError && (
            <p id="email-error" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {fieldError}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white font-semibold py-2.5 text-sm transition-colors"
        >
          {loading ? 'Sending…' : 'Send reset link'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-stone-500 dark:text-stone-400">
        <Link href="/login" className="text-green-700 dark:text-green-400 hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  )
}
