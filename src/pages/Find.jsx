import { motion, AnimatePresence } from 'framer-motion'
import { Search, SearchX } from 'lucide-react'
import { useApp } from '../store.jsx'
import { CATS, ACC, ServiceCard } from '../components/Common.jsx'
import VoiceButton from '../components/VoiceButton.jsx'
import { REGIONS } from '../data/regions.js'


export default function Find() {
  const { t, fq, setFq, services, region, setRegion } = useApp()
  const areas = [...new Set(services.filter((s) => s.state === region).map((s) => s.area))].sort()
  const { q, cat, area, acc } = fq
  const set = (p) => setFq({ ...fq, ...p })
  const toggleAcc = (k) => set({ acc: acc.includes(k) ? acc.filter((x) => x !== k) : [...acc, k] })
  const ql = q.trim().toLowerCase()
  const list = services
    .filter((s) => s.state === region && (cat === 'all' || s.cat === cat) && (area === 'all' || s.area === area) && acc.every((a) => s.acc.includes(a)))
    .filter((s) => !ql || `${s.name} ${s.type} ${s.area} ${s.desc}`.toLowerCase().includes(ql))
    .sort((a, b) => (a.dist ?? 999) - (b.dist ?? 999) || a.name.localeCompare(b.name))
  const dirty = q || cat !== 'all' || area !== 'all' || acc.length

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="h2">{t('find_title')}</h1>
      <div className="card mt-4 p-4"><VoiceButton /></div>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-semibold">{t('region_label')}</span>
        <select className="input" value={region} onChange={(e) => setRegion(e.target.value)}>
          {REGIONS.map((r) => <option key={r.code} value={r.code}>{r.state} ({r.city})</option>)}
        </select>
      </label>
      <label className="mt-5 flex items-center gap-3 rounded-2xl border border-slate-300 bg-white px-4 shadow-soft focus-within:ring-4 focus-within:ring-orange-400/60 dark:border-slate-700 dark:bg-slate-900">
        <Search size={22} className="text-slate-500" />
        <input value={q} onChange={(e) => set({ q: e.target.value })} placeholder={t('search_ph')} aria-label={t('search_btn')}
          className="w-full bg-transparent py-4 text-lg placeholder:text-slate-500 focus:outline-none" />
      </label>

      <div className="card mt-5 space-y-5 p-5">
        <div className="flex flex-wrap gap-2">
          {['all', ...Object.keys(CATS)].map((c) => (
            <button key={c} onClick={() => set({ cat: c })} aria-pressed={cat === c} className={`chip ${cat === c ? 'chip-on' : ''}`}>{t('cat_' + c)}</button>
          ))}
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">{t('area')}</p>
          {areas.length > 12 ? (
            <select className="input" value={area} onChange={(e) => set({ area: e.target.value })} aria-label={t('area')}>
              <option value="all">{t('all_areas')}</option>
              {areas.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          ) : (
          <div className="flex flex-wrap gap-2">
            {['all', ...areas].map((a) => (
              <button key={a} onClick={() => set({ area: a })} aria-pressed={area === a} className={`chip ${area === a ? 'chip-on' : ''}`}>{a === 'all' ? t('all_areas') : a}</button>
            ))}
          </div>
          )}
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">{t('acc_filters')}</p>
          <div className="flex flex-wrap gap-2">
            {Object.keys(ACC).map((k) => { const Icon = ACC[k]; return (
              <button key={k} onClick={() => toggleAcc(k)} aria-pressed={acc.includes(k)} className={`chip ${acc.includes(k) ? 'chip-on' : ''}`}><Icon size={16} />{t('acc_' + k)}</button>
            ) })}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="font-semibold text-slate-700 dark:text-slate-300" aria-live="polite">{list.length} {t('results')} <span className="text-sm font-normal text-slate-600 dark:text-slate-400">· {t('dist_note')}</span></p>
        {dirty ? <button onClick={() => setFq({ q: '', cat: 'all', area: 'all', acc: [] })} className="text-sm font-semibold text-accent underline dark:text-orange-300">{t('clear')}</button> : null}
      </div>

      <motion.div layout className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {list.map((s) => <ServiceCard key={s.id} s={s} />)}
        </AnimatePresence>
      </motion.div>
      {!list.length && (
        <div className="card mt-4 flex flex-col items-center p-10 text-center">
          <SearchX size={40} className="text-slate-500" />
          <p className="mt-3 text-lg">{t('no_results')}</p>
        </div>
      )}
      <p className="mt-8 text-sm text-slate-600 dark:text-slate-400">{t('sample')}</p>
    </div>
  )
}
