import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, IndianRupee, MapPin, FileText, Phone, Bus, ShieldAlert, Check, X, Plus, ClipboardList, Volume2 } from 'lucide-react'
import { useApp } from '../store.jsx'
import { CATS, Badge } from '../components/Common.jsx'
import { describe } from '../voice.js'
import { ExplainBox } from '../components/Ai.jsx'

const Sec = ({ icon: Icon, title, children }) => (
  <section className="card p-6">
    <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-navy dark:text-white"><Icon size={22} className="text-teal-700 dark:text-teal-400" />{title}</h2>
    {children}
  </section>
)

export default function Details() {
  const { t, announce, sel, go, services, plan, addPlan, removePlan } = useApp()
  const [ans, setAns] = useState({})
  useEffect(() => setAns({}), [sel])
  const s = services.find((x) => x.id === sel)
  if (!s) return <div className="p-8"><button className="btn-ghost" onClick={() => go('find')}><ArrowLeft size={18} />{t('back')}</button></div>

  const C = CATS[s.cat]; const Icon = C.icon
  const inPlan = plan.includes(s.id)
  const done = s.elig.every((_, i) => ans[i] !== undefined)
  const ok = done && s.elig.every((_, i) => ans[i])

  return (
    <div>
      <div className={`bg-gradient-to-br ${C.grad} text-white`}>
        <div className="mx-auto max-w-4xl px-4 pb-14 pt-6">
          <button onClick={() => go('find')} className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/15 px-4 font-semibold hover:bg-white/25"><ArrowLeft size={18} />{t('back')}</button>
          <div className="mt-6 flex items-start gap-4">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/20"><Icon size={32} /></span>
            <div>
              <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">{s.name}</h1>
              <p className="mt-1 text-lg text-white/90">{t('cat_' + s.cat)} · {s.type}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 text-base sm:grid-cols-3">
            <p className="flex items-center gap-2 rounded-2xl bg-white/15 p-3"><MapPin size={18} />{s.area}{s.dist != null ? ` · ${s.dist} ${t('km')}` : ''}</p>
            <p className="flex items-center gap-2 rounded-2xl bg-white/15 p-3"><Clock size={18} />{s.hours}</p>
            <p className="flex items-center gap-2 rounded-2xl bg-white/15 p-3"><IndianRupee size={18} />{s.cost}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto -mt-6 max-w-4xl space-y-5 px-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
          <p className="text-lg">{s.desc}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={() => announce(describe(s, t), true)} className="btn-ghost"><Volume2 size={18} />{t('listen')}</button>
            <button onClick={() => addPlan(s.id)} disabled={inPlan} className="btn-primary flex-1 sm:flex-none">
              {inPlan ? <Check size={20} /> : <Plus size={20} />}{inPlan ? t('added') : t('add')}
            </button>
            {inPlan && <>
              <button onClick={() => go('plan')} className="btn-ghost"><ClipboardList size={18} />{t('plan_title')}</button>
              <button onClick={() => removePlan(s.id)} className="btn-ghost">{t('remove')}</button>
            </>}
          </div>
        </motion.div>

        <ExplainBox s={s} />

        <Sec icon={FileText} title={t('docs')}>
          <ul className="space-y-2">{s.docs.map((d) => <li key={d} className="flex items-start gap-2"><Check size={20} className="mt-1 shrink-0 text-teal-700 dark:text-teal-400" />{d}</li>)}</ul>
        </Sec>

        <Sec icon={Check} title={t('elig')}>
          <ul className="space-y-3">
            {s.elig.map((q, i) => (
              <li key={q} className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium">{q}</span>
                <span className="flex gap-2">
                  {[[true, 'yes', Check], [false, 'no', X]].map(([v, k, I]) => (
                    <button key={k} onClick={() => setAns({ ...ans, [i]: v })} aria-pressed={ans[i] === v} className={`chip ${ans[i] === v ? 'chip-on' : ''}`}><I size={16} />{t(k)}</button>
                  ))}
                </span>
              </li>
            ))}
          </ul>
          {done && <p role="status" className={`mt-4 rounded-2xl p-4 font-semibold ${ok ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200' : 'bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200'}`}>{ok ? t('elig_ok') : t('elig_no')}</p>}
        </Sec>

        <Sec icon={MapPin} title={t('access')}>
          {s.acc.length ? <div className="flex flex-wrap gap-2">{s.acc.map((a) => <Badge key={a} k={a} />)}</div> : <p>{t('none_acc')}</p>}
        </Sec>

        <Sec icon={Bus} title={t('bus')}>
          <p className="text-lg font-semibold">{s.bus.stop || t('ask_facility')}</p>
          <div className="mt-2 flex flex-wrap gap-2">{s.bus.routes.map((r) => <span key={r} className="rounded-lg bg-sky-100 px-3 py-1 font-bold text-sky-900 dark:bg-sky-500/20 dark:text-sky-200">{r}</span>)}</div>
        </Sec>

        <Sec icon={Phone} title={t('contact')}>
          <p className="text-lg font-semibold">{s.phone}</p>
          <p className="text-slate-700 dark:text-slate-300">{s.address}</p>
        </Sec>

        {s.real && (
          <div className="card p-5 text-sm">
            <p className="font-semibold text-teal-800 dark:text-teal-300">{t('official_data')}</p>
            <p className="mt-1">{t('source_label')}: {s.sourceUrl ? <a className="underline" href={s.sourceUrl} target="_blank" rel="noopener noreferrer">{s.source}</a> : s.source}</p>
            <p>{t('license_label')}: {s.license || '-'} · {t('as_of')}: {s.asOf || '-'}</p>
            <p className="mt-2">{t('real_note')}</p>
          </div>
        )}

        <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-100">
          <ShieldAlert className="mt-0.5 shrink-0" size={22} />
          <div><p>{t('disclaimer')}</p><p className="mt-1 font-semibold">{t('sample')}</p></div>
        </div>
      </div>
    </div>
  )
}
