import { useState } from 'react'
import { motion } from 'framer-motion'
import { HeartPulse, GraduationCap, Landmark, Briefcase, Bus, Accessibility, DoorOpen, Hand, UserRound, Sunset, MapPin, Clock, IndianRupee, Sparkles, Info, Plus, Check } from 'lucide-react'
import { useApp } from '../store.jsx'

export const CATS = {
  health: { icon: HeartPulse, tone: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300', grad: 'from-rose-700 to-pink-600' },
  education: { icon: GraduationCap, tone: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300', grad: 'from-indigo-700 to-blue-600' },
  civic: { icon: Landmark, tone: 'bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300', grad: 'from-teal-700 to-emerald-600' },
  jobs: { icon: Briefcase, tone: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300', grad: 'from-amber-700 to-orange-600' },
  transport: { icon: Bus, tone: 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300', grad: 'from-sky-700 to-cyan-600' },
}
export const ACC = { wheel: Accessibility, stepfree: DoorOpen, sign: Hand, female: UserRound, evening: Sunset }

export function CatIcon({ cat, size = 24, box = 'h-12 w-12' }) {
  const C = CATS[cat]; const Icon = C.icon
  return <span className={`grid shrink-0 place-items-center rounded-2xl ${box} ${C.tone}`}><Icon size={size} /></span>
}

export function Badge({ k }) {
  const { t } = useApp(); const Icon = ACC[k]
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900 ring-1 ring-teal-200 dark:bg-teal-500/10 dark:text-teal-200 dark:ring-teal-500/30">
      <Icon size={14} />{t('acc_' + k)}
    </span>
  )
}

export function ServiceCard({ s }) {
  const { t, go, plan, addPlan } = useApp()
  const inPlan = plan.includes(s.id)
  return (
    <motion.article layout whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="card flex flex-col p-5 transition-shadow hover:shadow-lift">
      <div className="flex items-start gap-3">
        <CatIcon cat={s.cat} />
        <div className="min-w-0">
          <h3 className="text-lg font-bold leading-snug text-navy dark:text-white">{s.name}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">{s.type} · <span className={`font-semibold ${s.real ? 'text-teal-800 dark:text-teal-300' : 'text-amber-800 dark:text-amber-300'}`}>{s.real ? t('official_data') : t('sample_tag')}</span></p>
        </div>
      </div>
      <ul className="mt-4 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
        <li className="flex items-center gap-2"><MapPin size={16} className="shrink-0 text-teal-700 dark:text-teal-400" />{s.area}{s.dist != null ? ` · ${s.dist} ${t('km')}` : ''}</li>
        <li className="flex items-center gap-2"><Clock size={16} className="shrink-0 text-teal-700 dark:text-teal-400" />{s.hours}</li>
        <li className="flex items-center gap-2"><IndianRupee size={16} className="shrink-0 text-teal-700 dark:text-teal-400" />{s.cost}</li>
      </ul>
      <div className="mt-4 flex flex-wrap gap-1.5">{s.acc.map((a) => <Badge key={a} k={a} />)}</div>
      <div className="mt-5 flex gap-2 pt-1 sm:mt-auto">
        <button onClick={() => go('details', s.id)} className="btn-primary flex-1">{t('view')}</button>
        <button onClick={() => addPlan(s.id)} disabled={inPlan} aria-label={t('add')} className="btn-ghost !px-4">
          {inPlan ? <Check size={20} /> : <Plus size={20} />}
        </button>
      </div>
    </motion.article>
  )
}

export function AIBox() {
  const { t, services, go } = useApp()
  const key = import.meta.env.VITE_AI_API_KEY
  const [q, setQ] = useState('')
  const [res, setRes] = useState(null)
  const ask = (e) => {
    e.preventDefault()
    const w = q.toLowerCase().split(/\s+/).filter((x) => x.length > 2)
    setRes(services.map((s) => ({ s, n: w.filter((x) => `${s.name} ${s.type} ${s.desc} ${s.cat}`.toLowerCase().includes(x)).length }))
      .filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 3).map((x) => x.s))
  }
  return (
    <section className="card p-6">
      <h2 className="flex items-center gap-2 text-xl font-bold text-navy dark:text-white"><Sparkles className="text-accent" size={22} />{t('ai_title')}</h2>
      {!key ? (
        <p role="status" className="mt-3 flex items-start gap-2 rounded-2xl bg-slate-100 p-4 text-slate-700 dark:bg-slate-800 dark:text-slate-300"><Info size={20} className="mt-0.5 shrink-0" />{t('ai_unavail')}</p>
      ) : (
        <form onSubmit={ask} className="mt-3">
          <div className="flex gap-2">
            <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('ai_ph')} aria-label={t('ai_ph')} />
            <button className="btn-primary">{t('ai_ask')}</button>
          </div>
          {res && (res.length ? <ul className="mt-3 space-y-2">{res.map((s) => (
            <li key={s.id}><button type="button" onClick={() => go('details', s.id)} className="w-full rounded-xl bg-slate-100 p-3 text-left font-semibold text-navy hover:bg-slate-200 dark:bg-slate-800 dark:text-white">{s.name}</button></li>
          ))}</ul> : <p className="mt-3 text-slate-600 dark:text-slate-400">{t('ai_none')}</p>)}
        </form>
      )}
    </section>
  )
}
