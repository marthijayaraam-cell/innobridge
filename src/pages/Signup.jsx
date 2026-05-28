import { useMemo, useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../supabase'

function useQuery() {
  return new URLSearchParams(useLocation().search)
}

export default function Signup() {
  const navigate = useNavigate()
  const query = useQuery()

  const queryRole = (query.get('role') || '').toLowerCase()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState(queryRole || 'student')
  const [collegeName, setCollegeName] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const canSubmit = useMemo(() => {
    return name.trim().length >= 2 && email.trim().includes('@') && password.length >= 6 && collegeName.trim().length >= 2
  }, [name, email, password, collegeName])

  async function onSubmit(e) {
    e.preventDefault()
    if (!canSubmit) return

    setLoading(true)
    setError('')

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role,
          college_name: collegeName,
        },
      },
    })

    if (error) {
      setLoading(false)
      setError(error.message)
      return
    }

    // Supabase may require email confirmation depending on project settings.
    setLoading(false)

    if (data?.user) {
      navigate('/dashboard')
    } else {
      navigate('/login')
    }
  }

  return (
    <div className="min-h-[100svh] bg-brand-background">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-5 py-14">
        <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-soft ring-1 ring-slate-200">
          <div className="mb-6">
            <div className="text-2xl font-extrabold tracking-tight text-slate-900">Create your account</div>
            <div className="mt-2 text-sm text-slate-600">Join InnoBridge as a student, faculty member, or company.</div>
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
              <label className="text-sm font-semibold text-slate-700" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-sm outline-none ring-0 placeholder:text-slate-400 focus:border-brand-accent/70 focus:ring-2 focus:ring-brand-accent/20"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                autoComplete="name"
                required
              />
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
                autoComplete="new-password"
                required
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700" htmlFor="college">
                College Name
              </label>
              <input
                id="college"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-sm outline-none ring-0 placeholder:text-slate-400 focus:border-brand-accent/70 focus:ring-2 focus:ring-brand-accent/20"
                placeholder={role === 'company' ? 'Company name (e.g., InnoCorp)' : 'e.g., Inno University'}
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                type="text"
                required
              />
            </div>

            {error ? <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}

            <button
              disabled={!canSubmit || loading}
              className="w-full rounded-2xl bg-brand-primary px-4 py-3 text-sm font-bold text-white shadow-soft transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
            >
              {loading ? 'Creating account...' : 'Sign up'}
            </button>

            <div className="text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link className="font-bold text-brand-accent hover:underline" to="/login">
                Login
              </Link>
            </div>
          </form>

          <div className="mt-5 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
            <div className="text-xs font-bold text-slate-800">Note</div>
            <div className="mt-1 text-xs text-slate-600">
              Role and college info are stored in your Supabase profile (user_metadata) during signup.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

