import { useApp } from '../store.jsx'
import { REGIONS } from '../data/regions.js'

// Schematic India map as extruded glass tiles. Every state / UT is a real button; a list is offered as an alternative.
export default function IndiaMap() {
  const { t, region, setRegion, pickRegion, services } = useApp()
  const cur = REGIONS.find((r) => r.code === region) || REGIONS[0]
  const count = services.filter((s) => s.state === cur.code).length
  return (
    <section className="mx-auto mt-16 max-w-6xl px-4">
      <h2 className="h2">{t('map_title')}</h2>
      <p className="mt-1 text-slate-700 dark:text-slate-300">{t('map_sub')}</p>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="card p-4 pb-8 sm:p-8 sm:pb-12">
          <div className="map-stage">
            <div className="map-plane">
              <div dir="ltr" role="group" aria-label={t('map_title')} className="grid gap-1.5 sm:gap-2.5" style={{ gridTemplateColumns: 'repeat(9, minmax(0, 1fr))' }}>
                {REGIONS.map((r) => (
                  <button key={r.code} onClick={() => setRegion(r.code)} aria-pressed={r.code === cur.code} aria-label={`${r.state}, ${r.city}`} title={`${r.state} · ${r.city}`}
                    style={{ gridColumn: r.pos[0] + 1, gridRow: r.pos[1] + 1 }}
                    className={`tile3d aspect-square rounded-xl text-[11px] font-extrabold sm:text-sm ${r.code === cur.code ? 'bg-accent text-white' : 'bg-teal-100/95 text-teal-950 dark:bg-teal-400/30 dark:text-teal-50'}`}>
                    {r.code}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-6 text-xs text-slate-600 dark:text-slate-400">{t('map_note')}</p>
        </div>
        <div className="card flex flex-col gap-4 p-6">
          <label className="block">
            <span className="mb-1.5 block font-semibold">{t('region_label')}</span>
            <select className="input" value={cur.code} onChange={(e) => setRegion(e.target.value)}>
              {REGIONS.map((r) => <option key={r.code} value={r.code}>{r.state} ({r.city})</option>)}
            </select>
          </label>
          <div className="rounded-2xl bg-white/60 p-4 dark:bg-slate-800/60">
            <p className="text-xl font-bold text-navy dark:text-white">{cur.state}</p>
            <p className="text-slate-700 dark:text-slate-300">{cur.city} · {count} {t('results')}</p>
          </div>
          <button onClick={() => pickRegion(cur.code)} className="btn-primary">{t('map_find')} {cur.city}</button>
        </div>
      </div>
    </section>
  )
}
