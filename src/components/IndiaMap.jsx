import { useApp } from '../store.jsx'
import { REGIONS } from '../data/regions.js'

// Schematic tile map of India: every state / UT is a big, keyboard-friendly button.
export default function IndiaMap() {
  const { t, region, setRegion, pickRegion, services } = useApp()
  const cur = REGIONS.find((r) => r.code === region) || REGIONS[0]
  const count = services.filter((s) => s.state === cur.code).length
  return (
    <section className="mx-auto mt-16 max-w-6xl px-4">
      <h2 className="h2">{t('map_title')}</h2>
      <p className="mt-1 text-slate-700 dark:text-slate-300">{t('map_sub')}</p>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="card p-4 sm:p-6">
          <div dir="ltr" role="group" aria-label={t('map_title')} className="grid gap-1.5 sm:gap-2" style={{ gridTemplateColumns: 'repeat(9, minmax(0, 1fr))' }}>
            {REGIONS.map((r) => (
              <button key={r.code} onClick={() => setRegion(r.code)} aria-pressed={r.code === cur.code} aria-label={`${r.state}, ${r.city}`} title={`${r.state} · ${r.city}`}
                style={{ gridColumn: r.pos[0] + 1, gridRow: r.pos[1] + 1 }}
                className={`aspect-square rounded-xl text-[11px] font-extrabold transition sm:text-sm ${r.code === cur.code ? 'bg-accent text-white ring-4 ring-orange-300' : 'bg-teal-100 text-teal-900 hover:bg-teal-200 dark:bg-teal-500/20 dark:text-teal-200 dark:hover:bg-teal-500/30'}`}>
                {r.code}
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-600 dark:text-slate-400">{t('map_note')}</p>
        </div>
        <div className="card flex flex-col gap-4 p-6">
          <label className="block">
            <span className="mb-1.5 block font-semibold">{t('region_label')}</span>
            <select className="input" value={cur.code} onChange={(e) => setRegion(e.target.value)}>
              {REGIONS.map((r) => <option key={r.code} value={r.code}>{r.state} ({r.city})</option>)}
            </select>
          </label>
          <div className="rounded-2xl bg-navy-50 p-4 dark:bg-slate-800">
            <p className="text-xl font-bold text-navy dark:text-white">{cur.state}</p>
            <p className="text-slate-700 dark:text-slate-300">{cur.city} · {count} {t('results')}</p>
          </div>
          <button onClick={() => pickRegion(cur.code)} className="btn-primary">{t('map_find')} {cur.city}</button>
        </div>
      </div>
    </section>
  )
}
