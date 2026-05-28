import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'

export default function Login() {
  const navigate = useNavigate()
  const [role, setRole] = useState('student')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const canSubmit = useMemo(() => email.trim().length > 4 && password.length >= 6, [email, password])

  async function onSubmit(e) {
    e.preventDefault()
    if (!canSubmit) return

    setLoading(true)
    setError('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setLoading(false)
      setError(error.message)
      return
    }

    // Role currently comes from user_metadata (set during signup). We keep role selector for UX.
    navigate('/dashboard')
  }

  return (
    <div className="min-h-[100svh] bg-brand-background">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-5 py-14">
        <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-soft ring-1 ring-slate-200">
          <div className="mb-6">
            <div className="text-2xl font-extrabold tracking-tight text-slate-900">Welcome back</div>
            <div className="mt-2 text-sm text-slate-600">Login to your InnoBridge account.</div>
          </div>

          <form className="space-y-4" onSubmit={onSubmit}>
            <div>
              <label className="text-sm font-semibold text-slate-700">Role</label>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[
                  { id: 'student', label: 'Student' },
                  { id: 'faculty', label: 'Faculty' },
                  { id: 'company', label: 'Company' },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={
                      role === r.id
                        ? 'rounded-xl bg-brand-primary px-3 py-2 text-sm font-bold text-white shadow-soft'
                        : 'rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50'
                    }
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-sm outline-none ring-0 placeholder:text-slate-400 focus:border-brand-accent/70 focus:ring-2 focus:ring-brand-accent/20"
                placeholder="name@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                required
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-sm outline-none ring-0 placeholder:text-slate-400 focus:border-brand-accent/70 focus:ring-2 focus:ring-brand-accent/20"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                autoComplete="current-password"
                required
              />
            </div>

            {error ? <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}

            <button
              disabled={!canSubmit || loading}
              className="w-full rounded-2xl bg-brand-primary px-4 py-3 text-sm font-bold text-white shadow-soft transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

            <div className="text-center text-sm text-slate-600">
              Don’t have an account?{' '}
              <Link className="font-bold text-brand-accent hover:underline" to="/signup">
                Sign up
              </Link>
            </div>
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-10 text-center text-xs text-slate-500">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-2 ring-1 ring-slate-200">
          <span className="h-2 w-2 rounded-full bg-brand-accent" />
          Role: {role}
        </span>
      </div>
    </div>
  )
}

