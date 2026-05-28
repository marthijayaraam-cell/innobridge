import { useMemo, useState } from 'react'
import ProjectCard from '../components/ProjectCard'

export default function InnovationFeed() {
  const [domain, setDomain] = useState('All')
  const [stage, setStage] = useState('All')

  const projects = useMemo(
    () => [
      {
        id: 201,
        title: 'Thermal Comfort Forecasting',
        description: 'Predicts indoor comfort using weather + occupancy patterns to recommend ventilation schedules.',
        domains: ['Climate', 'Energy', 'AI/ML'],
        stage: 'Launched',
        facultyRating: 4.7,
        college: 'Aster Labs',
      },
      {
        id: 202,
        title: 'Low-Cost Water Quality Sensor',
        description: 'Modular chemistry sensors for schools to monitor pH, turbidity, and contaminants.',
        domains: ['IoT', 'Health', 'Sustainability'],
        stage: 'Pilot',
        facultyRating: 4.5,
        college: 'Greenfield Institute',
      },
      {
        id: 203,
        title: 'Study Buddy: Spaced Practice Planner',
        description: 'A scheduling engine that learns preferences and builds weekly revision plans.',
        domains: ['Education', 'Productivity'],
        stage: 'Prototype',
        facultyRating: 4.3,
        college: 'Riverview College',
      },
      {
        id: 204,
        title: 'Road Safety Helmet Detection',
        description: 'Computer vision for helmet detection to improve compliance around campuses and crossings.',
        domains: ['Computer Vision', 'Public Safety'],
        stage: 'Ideation',
        facultyRating: 4.1,
        college: 'Tech Nova',
      },
      {
        id: 205,
        title: 'Accessible Indoor Maps with Haptics',
        description: 'Turn-by-turn indoor navigation for visually impaired users with tactile feedback.',
        domains: ['Accessibility', 'HCI', 'Mobile'],
        stage: 'Launched',
        facultyRating: 4.9,
        college: 'Coastal Institute',
      },
      {
        id: 206,
        title: 'Campus Energy Coach',
        description: 'Detects usage spikes and recommends energy-saving actions for student residences.',
        domains: ['Energy', 'Data Science'],
        stage: 'Pilot',
        facultyRating: 4.6,
        college: 'Inno University',
      },
    ],
    []
  )

  const domains = useMemo(() => {
    const s = new Set()
    projects.forEach((p) => (p.domains || []).forEach((d) => s.add(d)))
    return ['All', ...Array.from(s).sort((a, b) => a.localeCompare(b))]
  }, [projects])

  const stages = useMemo(() => ['All', 'Ideation', 'Prototype', 'Pilot', 'Launched'], [])

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const domainOk = domain === 'All' ? true : (p.domains || []).includes(domain)
      const stageOk = stage === 'All' ? true : p.stage === stage
      return domainOk && stageOk
    })
  }, [projects, domain, stage])

  return (
    <div className="min-h-[100svh] bg-brand-background">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Innovation Feed</h1>
            <p className="mt-2 text-sm text-slate-600">Explore projects with domain tags, stage badges, and faculty ratings.</p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm ring-1 ring-slate-200">
            {filtered.length} projects
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-6 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="text-xs font-bold text-slate-500">Domain</div>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm outline-none focus:border-brand-accent/70 focus:ring-2 focus:ring-brand-accent/20"
              >
                {domains.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-500">Stage</div>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm outline-none focus:border-brand-accent/70 focus:ring-2 focus:ring-brand-accent/20"
              >
                {stages.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="hidden lg:flex lg:flex-col lg:justify-center lg:pl-2">
              <div className="text-xs font-bold text-slate-500">Tip</div>
              <div className="mt-1 text-xs font-semibold text-slate-600">
                Use filters to preview what companies will see.
              </div>
            </div>
          </div>
        </div>

        {/* Feed Grid */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </div>
  )
}

