import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'

function formatCount(n) {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(n)
}

export default function Dashboard() {
  const [activeDomain, setActiveDomain] = useState('All')

  const projects = useMemo(
    () => [
      {
        id: 101,
        title: 'Smart Campus Composting',
        description: 'An IoT bin system that detects fill levels and optimizes compost scheduling.',
        domains: ['IoT', 'Sustainability', 'Waste Management'],
        stage: 'Prototype',
        facultyRating: 4.6,
        college: 'Inno University',
      },
      {
        id: 102,
        title: 'AI Tutor for Differential Equations',
        description: 'Personalized practice sets with explanation graphs and step-by-step feedback.',
        domains: ['AI/ML', 'Education', 'Learning Tools'],
        stage: 'Ideation',
        facultyRating: 4.2,
        college: 'Riverview College',
      },
      {
        id: 103,
        title: 'Cyclone Early-Warning Dashboard',
        description: 'A prediction + alert interface for coastal communities using sensor fusion.',
        domains: ['Data Science', 'Climate', 'Public Safety'],
        stage: 'Pilot',
        facultyRating: 4.8,
        college: 'Coastal Institute',
      },
      {
        id: 104,
        title: 'Accessible Braille Navigation',
        description: 'A mobile experience that maps indoor spaces with haptic guidance for navigation.',
        domains: ['Accessibility', 'HCI', 'Mobile'],
        stage: 'Launched',
        facultyRating: 4.9,
        college: 'Tech Nova',
      },
    ],
    []
  )

  const allDomains = useMemo(() => {
    const s = new Set()
    projects.forEach((p) => (p.domains || []).forEach((d) => s.add(d)))
    return ['All', ...Array.from(s).sort((a, b) => a.localeCompare(b))]
  }, [projects])

  const filtered = useMemo(() => {
    if (activeDomain === 'All') return projects
    return projects.filter((p) => (p.domains || []).includes(activeDomain))
  }, [projects, activeDomain])

  const metrics = useMemo(() => {
    return {
      projects: projects.length,
      avgRating: projects.length
        ? projects.reduce((acc, p) => acc + (Number(p.facultyRating) || 0), 0) / projects.length
        : 0,
    }
  }, [projects])

  return (
    <div className="min-h-[100svh] bg-brand-background">
      <div className="mx-auto max-w-6xl px-5 py-10">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Student Dashboard</h1>
            <p className="mt-2 text-sm text-slate-600">Your projects, domain focus, and faculty feedback at a glance.</p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/feed"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              View Innovation Feed
            </Link>
          </div>
        </div>

        {/* Metrics */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="text-xs font-bold text-slate-500">Your projects</div>
            <div className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">{formatCount(metrics.projects)}</div>
            <div className="mt-1 text-sm text-slate-600">Currently tracked innovations</div>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="text-xs font-bold text-slate-500">Avg faculty rating</div>
            <div className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">{metrics.avgRating.toFixed(1)}</div>
            <div className="mt-1 text-sm text-slate-600">Across your active projects</div>
          </div>
          <div className="hidden rounded-3xl bg-gradient-to-b from-brand-background to-white p-5 shadow-soft ring-1 ring-slate-200 lg:block">
            <div className="text-xs font-bold text-slate-500">Next milestones</div>
            <div className="mt-2 space-y-2">
              <div className="text-sm font-bold text-slate-900">• Prototype review sessions</div>
              <div className="text-sm font-bold text-slate-900">• Pilot readiness checklist</div>
            </div>
          </div>
        </div>

        {/* Domain Filter */}
        <div className="mt-6 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm font-extrabold tracking-tight text-slate-900">Filter by domain</div>
              <div className="mt-1 text-xs text-slate-600">Narrow your dashboard focus.</div>
            </div>

            <div className="flex flex-wrap gap-2">
              {allDomains.map((d) => {
                const active = d === activeDomain
                return (
                  <button
                    key={d}
                    onClick={() => setActiveDomain(d)}
                    className={
                      active
                        ? 'rounded-full bg-brand-primary px-4 py-1.5 text-xs font-bold text-white shadow-soft'
                        : 'rounded-full bg-white px-4 py-1.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
                    }
                  >
                    {d}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </div>
  )
}

