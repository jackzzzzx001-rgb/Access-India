import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, CheckCircle2, Circle, FileText, ArrowRight, PartyPopper, ClipboardList } from 'lucide-react'
import { useApp } from '../store.jsx'
import { CatIcon } from '../components/Common.jsx'

export default function Plan() {
  const { t, plan, services, checks, toggle, removePlan, go } = useApp()
  const items = plan.map((id) => services.find((s) => s.id === id)).filter(Boolean)
  const stepsOf = (s) => [t('step_docs'), (s.bus.stop ? `${t('step_travel')}: ${s.bus.stop} (${s.bus.routes.join(', ')})` : `${t('step_travel')}: ${t('ask_facility')}`), `${t('step_visit')}: ${s.hours}`]
  const total = items.length * 3
  const done = items.reduce((n, s) => n + [0, 1, 2].filter((i) => checks[`${s.id}:${i}`]).length, 0)
  const pct = total ? Math.round((done / total) * 100) : 0

  const docs = new Map()
  items.forEach((s) => s.docs.forEach((d) => docs.set(d, [...(docs.get(d) || []), s.name])))
  let next = null
  for (const s of items) { const i = [0, 1, 2].find((i) => !checks[`${s.id}:${i}`]); if (i !== undefined) { next = `${stepsOf(s)[i]} — ${s.name}`; break } }

  if (!items.length) return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300"><ClipboardList size={38} /></span>
      <h1 className="h2 mt-5">{t('plan_title')}</h1>
      <p className="mt-2 text-lg text-slate-700 dark:text-slate-300">{t('plan_empty')}</p>
      <button onClick={() => go('find')} className="btn-primary mt-6">{t('find_more')}<ArrowRight size={18} /></button>
    </div>
  )

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="h2">{t('plan_title')}</h1>

      <div className="card mt-5 p-6">
        <div className="flex items-end justify-between">
          <p className="font-semibold">{t('progress')}</p>
          <p className="text-3xl font-extrabold text-navy dark:text-white">{pct}%</p>
        </div>
        <div className="mt-3 h-4 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <motion.div className="h-full rounded-full bg-gradient-to-r from-teal-600 to-emerald-500" initial={false} animate={{ width: `${pct}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
        </div>
        <p className="mt-4 flex items-start gap-2 rounded-2xl bg-orange-50 p-4 font-semibold text-orange-950 dark:bg-orange-500/10 dark:text-orange-100">
          {next ? <><ArrowRight size={20} className="mt-0.5 shrink-0" /><span>{t('next')}: {next}</span></> : <><PartyPopper size={20} className="mt-0.5 shrink-0" />{t('all_done')}</>}
        </p>
      </div>

      <div className="mt-5 space-y-4">
        <AnimatePresence>
          {items.map((s) => (
            <motion.div key={s.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -40 }} className="card p-5">
              <div className="flex items-start gap-3">
                <CatIcon cat={s.cat} />
                <div className="min-w-0 flex-1">
                  <button onClick={() => go('details', s.id)} className="text-left text-lg font-bold text-navy underline-offset-2 hover:underline dark:text-white">{s.name}</button>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{s.area}{s.dist != null ? ` · ${s.dist} ${t('km')}` : ''}</p>
                </div>
                <button onClick={() => removePlan(s.id)} className="chip !px-3 text-red-700 dark:text-red-300" aria-label={`${t('remove')} ${s.name}`}><Trash2 size={18} /></button>
              </div>
              <ul className="mt-4 space-y-2">
                {stepsOf(s).map((label, i) => {
                  const on = !!checks[`${s.id}:${i}`]
                  return (
                    <li key={i}>
                      <button onClick={() => toggle(`${s.id}:${i}`)} aria-pressed={on} className="flex min-h-[48px] w-full items-center gap-3 rounded-xl bg-slate-50 px-4 py-2 text-left hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800">
                        {on ? <CheckCircle2 className="shrink-0 text-teal-700 dark:text-teal-400" /> : <Circle className="shrink-0 text-slate-500" />}
                        <span className={on ? 'text-slate-500 line-through' : ''}>{label}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <section className="card mt-5 p-6">
        <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-navy dark:text-white"><FileText size={22} className="text-teal-700 dark:text-teal-400" />{t('carry')}</h2>
        <ul className="space-y-2">
          {[...docs].map(([d, from]) => (
            <li key={d} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950"><span className="font-semibold">{d}</span><span className="block text-sm text-slate-600 dark:text-slate-400">{from.join(' · ')}</span></li>
          ))}
        </ul>
      </section>
      <button onClick={() => go('find')} className="btn-ghost mt-5 w-full sm:w-auto">{t('find_more')}</button>
    </div>
  )
}
