export default function Placeholder({ title = 'Page' }) {
  return (
    <div className="min-h-[100svh] bg-brand-background">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">{title}</h2>
          <p className="mt-2 text-sm text-slate-600">UI placeholder.</p>
        </div>
      </div>
    </div>
  )
}

