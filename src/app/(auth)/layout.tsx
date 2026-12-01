import type { ReactNode } from 'react'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-950 via-stone-900 to-green-900 px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-stone-900 rounded-2xl shadow-2xl p-8">
        {children}
      </div>
    </div>
  )
}
