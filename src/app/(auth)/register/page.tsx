'use client'

import { useState } from 'react'
import Link from 'next/link'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/client'

const schema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters.'),
    email: z.string().email('Enter a valid email address.'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters.')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter.')
      .regex(/[0-9]/, 'Password must contain at least one number.'),
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  })

type Fields = 'name' | 'email' | 'password' | 'confirmPassword'
type FieldErrors = Partial<Record<Fields, string>>

export default function RegisterPage() {
  const supabase = createClient()

  const [fields, setFields] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [authError, setAuthError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  if (!supabase) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-stone-900 dark:text-white mb-4">Create account</h1>
        <p className="text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg p-4 text-sm">
          Sign-in not configured. Add Supabase env vars to enable accounts.
        </p>
      </div>
    )
  }

  function set(field: Fields) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setFields((prev) => ({ ...prev, [field]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFieldErrors({})
    setAuthError('')

    const result = schema.safeParse(fields)
    if (!result.success) {
      const errs: FieldErrors = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0] as Fields
        if (!errs[field]) errs[field] = issue.message
      }
      setFieldErrors(errs)
      return
    }

    setLoading(true)
    try {
      const { error } = await supabase!.auth.signUp({
        email: result.data.email,
        password: result.data.password,
        options: {
          data: { full_name: result.data.name },
        },
      })
      if (error) {
        setAuthError(error.message)
      } else {
        setSuccess(true)
      }
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-stone-900 dark:text-white mb-4">Check your email</h1>
        <p className="text-stone-600 dark:text-stone-300 text-sm mb-6">
          We sent a confirmation link to <strong>{fields.email}</strong>. Click it to activate your account, then{' '}
          <Link href="/auth/login" className="text-green-700 dark:text-green-400 hover:underline">sign in</Link>.
        </p>
      </div>
    )
  }

  const inputClass =
    'w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 px-3 py-2 text-stone-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-600'

  function fieldBlock(id: Fields, label: string, type = 'text', autoComplete?: string) {
    return (
      <div>
        <label htmlFor={id} className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
          {label}
        </label>
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          value={fields[id]}
          onChange={set(id)}
          aria-describedby={fieldErrors[id] ? `${id}-error` : undefined}
          className={inputClass}
        />
        {fieldErrors[id] && (
          <p id={`${id}-error`} className="mt-1 text-xs text-red-600 dark:text-red-400">
            {fieldErrors[id]}
          </p>
        )}
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-900 dark:text-white mb-2">Create account</h1>
      <p className="text-stone-500 dark:text-stone-400 text-sm mb-6">Join Trail Explorer.</p>

      {authError && (
        <div role="alert" className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm">
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {fieldBlock('name', 'Full name', 'text', 'name')}
        {fieldBlock('email', 'Email', 'email', 'email')}
        {fieldBlock('password', 'Password', 'password', 'new-password')}
        {fieldBlock('confirmPassword', 'Confirm password', 'password', 'new-password')}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white font-semibold py-2.5 text-sm transition-colors"
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-stone-500 dark:text-stone-400">
        Already have an account?{' '}
        <Link href="/auth/login" className="text-green-700 dark:text-green-400 font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
