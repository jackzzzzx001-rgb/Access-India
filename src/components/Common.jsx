import { useRef } from 'react'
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

// Pointer tilt for mouse users; disabled for touch and when the user prefers reduced motion.
export function Tilt({ children, className = '', max = 5 }) {
  const ref = useRef(null)
  const ok = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches
  const move = (e) => {
    if (!ok() || !ref.current) return
    const el = ref.current, r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max * 2}deg) rotateY(${(x - 0.5) * max * 2}deg)`
    el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`)
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }
  return <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt ${className}`}>{children}</div>
}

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
    <Tilt className="h-full rounded-3xl"><article className="card flex h-full flex-col p-5">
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
    </article></Tilt>
  )
}

