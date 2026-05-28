import { ArrowRight, BookOpen, Building2, Lightbulb, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

const features = [
  {
    icon: Lightbulb,
    title: 'Showcase your ideas',
    desc: 'Create a project profile and describe what you’re building.',
  },
  {
    icon: BookOpen,
    title: 'Get discovered',
    desc: 'Students, faculty, and companies explore innovations that matter.',
  },
  {
    icon: Building2,
    title: 'Collaborate across colleges',
    desc: 'Find teams, mentors, and opportunities beyond your campus.',
  },
  {
    icon: Users,
    title: 'Bridge to industry',
    desc: 'Companies can connect with promising projects and talent.',
  },
]

export default function Landing() {
  return (
    <div className="min-h-[calc(100svh-0px)] bg-brand-background">
      {/* Header */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-xl bg-brand-primary/10 p-2">
            <div className="h-full w-full rounded-lg bg-gradient-to-br from-brand-primary to-brand-accent" />
          </div>
          <div>
            <div className="text-[15px] font-semibold text-slate-900">InnoBridge</div>
            <div className="text-xs text-slate-500">Student Innovation Platform</div>
          </div>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <Link className="text-sm font-medium text-slate-700 hover:text-slate-900" to="/">Home</Link>
          <Link className="text-sm font-medium text-slate-700 hover:text-slate-900" to="/feed">Feed</Link>
          <Link className="text-sm font-medium text-slate-700 hover:text-slate-900" to="/dashboard">Dashboard</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 md:inline-flex"
          >
            Login
          </Link>

          <Link
            to="/signup?role=student"
            className="rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white shadow-soft hover:brightness-105"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-6xl px-5 pb-16">
        <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-brand-background">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-brand-accent/25 blur-3xl" />
            <div className="absolute -right-24 top-10 h-64 w-64 rounded-full bg-brand-primary/20 blur-3xl" />
          </div>

          <div className="relative grid items-center gap-10 px-6 py-12 md:grid-cols-2 md:px-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-brand-accent" />
                Discover innovation faster
              </div>
              <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                Where Student Innovation Gets Discovered
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                InnoBridge connects students, faculty, and companies—making it easier to showcase ideas, find
                collaborators, and move projects into impact.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/signup?role=student"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-primary px-6 py-3 text-sm font-bold text-white shadow-soft hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                >
                  Join as Student
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/signup?role=company"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-800 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                >
                  Join as Company
                  <ArrowRight size={16} />
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-slate-600">
                <div className="rounded-full bg-white/70 px-3 py-1 ring-1 ring-slate-200">Verified profiles</div>
                <div className="rounded-full bg-white/70 px-3 py-1 ring-1 ring-slate-200">Project discovery</div>
                <div className="rounded-full bg-white/70 px-3 py-1 ring-1 ring-slate-200">Industry collaboration</div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-slate-200">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-bold text-slate-900">Today’s Trending Projects</div>
                    <div className="mt-1 text-xs text-slate-500">A preview of how your work can be discovered.</div>
                  </div>
                  <div className="rounded-2xl bg-brand-accent/10 px-3 py-1 text-xs font-bold text-brand-accent">
                    Live
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-primary to-brand-accent" />
                        <div>
                          <div className="text-sm font-semibold text-slate-900">Project #{i + 1}</div>
                          <div className="text-xs text-slate-500">College • Category • Status</div>
                        </div>
                      </div>
                      <div className="rounded-xl bg-white px-3 py-1 text-xs font-bold text-slate-700">
                        View
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-accent p-[1px]">
                  <div className="rounded-2xl bg-white p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-slate-900">Get matched faster</div>
                        <div className="text-xs text-slate-500">Companies browse projects aligned to their needs.</div>
                      </div>
                      <div className="rounded-2xl bg-brand-primary px-3 py-2 text-xs font-bold text-white">
                        Explore
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-brand-accent/20 blur-2xl" />
              <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-brand-primary/15 blur-2xl" />
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mt-14">
          <div className="flex items-end justify-between gap-5">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">Built for every innovator</h2>
              <p className="mt-2 text-sm text-slate-600">Four ways InnoBridge helps you move from idea to impact.</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-accent/30"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary transition group-hover:bg-brand-primary/15">
                    <Icon size={20} strokeWidth={2.2} />
                  </div>
                  <div className="text-base font-bold text-slate-900">{title}</div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="mt-14 rounded-3xl border border-slate-200 bg-white px-6 py-8 md:px-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[{ v: '500+', l: 'Students' }, { v: '200+', l: 'Projects' }, { v: '20+', l: 'Colleges' }, { v: '10+', l: 'Companies' }].map(
              (s) => (
                <div key={s.l} className="rounded-2xl bg-gradient-to-b from-brand-background to-white p-5 ring-1 ring-slate-200">
                  <div className="text-3xl font-extrabold tracking-tight text-slate-900">{s.v}</div>
                  <div className="mt-1 text-sm font-semibold text-slate-600">{s.l}</div>
                </div>
              ),
            )}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="text-sm font-bold text-slate-900">Ready to join the discovery?</div>
              <div className="mt-1 text-xs text-slate-600">Create a profile in minutes and start connecting.</div>
            </div>
            <div className="flex gap-3">
              <Link
                to="/signup?role=student"
                className="inline-flex items-center justify-center rounded-2xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white shadow-soft hover:brightness-105"
              >
                Join as Student
              </Link>
              <Link
                to="/signup?role=company"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 shadow-sm hover:bg-slate-50"
              >
                Join as Company
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-5 pb-10 text-xs text-slate-500">
        <div className="flex flex-col gap-2 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} InnoBridge. All rights reserved.</span>
          <span>Built with React, Tailwind, and Supabase.</span>
        </div>
      </footer>
    </div>
  )
}

