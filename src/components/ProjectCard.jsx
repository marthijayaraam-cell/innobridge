import { Clock3, Award, Tag } from 'lucide-react'
import Stars from './Stars'

const stageToTone = {
  Ideation: {
    bg: 'bg-brand-accent/10',
    text: 'text-brand-accent',
    ring: 'ring-brand-accent/20',
  },
  Prototype: {
    bg: 'bg-amber-100',
    text: 'text-amber-700',
    ring: 'ring-amber-200',
  },
  Pilot: {
    bg: 'bg-indigo-100',
    text: 'text-indigo-700',
    ring: 'ring-indigo-200',
  },
  Launched: {
    bg: 'bg-emerald-100',
    text: 'text-emerald-700',
    ring: 'ring-emerald-200',
  },
}

export default function ProjectCard({ project }) {
  const stage = project.stage || 'Ideation'
  const tone = stageToTone[stage] || stageToTone.Ideation

  return (
    <article className="group relative rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-accent/30">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-base font-extrabold tracking-tight text-slate-900">{project.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-slate-600">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.domains?.slice(0, 4).map((d) => (
              <span
                key={d}
                className="inline-flex items-center gap-1 rounded-full bg-brand-primary/5 px-3 py-1 text-xs font-bold text-brand-primary ring-1 ring-brand-primary/10"
              >
                <Tag size={12} />
                {d}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-end gap-3">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ring-1 ${tone.bg} ${tone.text} ${tone.ring}`}
            title="Current stage"
          >
            <Clock3 size={13} className="mr-1" />
            {stage}
          </span>

          <div className="rounded-2xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
            <div className="flex items-center gap-2">
              <Award size={14} className="text-brand-accent" />
              <div className="text-xs font-bold text-slate-700">Faculty</div>
            </div>
            <div className="mt-1">
              <Stars rating={project.facultyRating} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="text-xs font-semibold text-slate-500">
          {project.college ? project.college : 'College'}
        </div>
        <div className="text-xs font-bold text-slate-700">#{project.id}</div>
      </div>
    </article>
  )
}

