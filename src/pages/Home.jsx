import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, ShieldCheck, Languages, Accessibility, ListChecks, MapPinned, FileCheck2, HeartPulse, GraduationCap, Bus } from 'lucide-react'
import { useApp } from '../store.jsx'
import { CATS, CatIcon, ServiceCard } from '../components/Common.jsx'
import { AiAssistant } from '../components/Ai.jsx'
import VoiceButton from '../components/VoiceButton.jsx'
import IndiaMap from '../components/IndiaMap.jsx'

// Decorative floating glass slabs (hidden from assistive tech)
function HeroStage() {
  const { t } = useApp()
  const slabs = [
    { cat: 'health', badge: 'acc_wheel', pos: { left: '2%', top: '0%' }, rx: 14, ry: -20, delay: '0s' },
    { cat: 'education', badge: 'acc_sign', pos: { left: '30%', top: '33%' }, rx: 10, ry: -14, delay: '-2.3s' },
    { cat: 'transport', badge: 'acc_stepfree', pos: { left: '6%', top: '66%' }, rx: 12, ry: -22, delay: '-4.6s' },
  ]
  return (
    <div aria-hidden="true" className="stage relative hidden h-[430px] lg:block">
      {slabs.map(({ cat, badge, pos, rx, ry, delay }) => (
        <div key={cat} className="slab glass-strong absolute w-60 rounded-3xl p-4" style={{ ...pos, '--rx': `${rx}deg`, '--ry': `${ry}deg`, animationDelay: delay }}>
          <div className="flex items-center gap-3"><CatIcon cat={cat} /><p className="font-bold text-navy dark:text-white">{t('cat_' + cat)}</p></div>
          <p className="mt-3 inline-flex rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900 dark:bg-teal-500/15 dark:text-teal-200">{t(badge)}</p>
        </div>
      ))}
    </div>
  )
}

export default function Home() {
  const { t, search, services, region } = useApp()
  const [q, setQ] = useState('')
  const featured = ['health', 'education', 'jobs'].map((c) => services.find((s) => s.state === region && s.cat === c)).filter(Boolean)
  const steps = [[Search, 's1t', 's1d'], [FileCheck2, 's2t', 's2d'], [ListChecks, 's3t', 's3d']]

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:pt-10">
        <div className="glass-strong relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-8">
          <div>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-1.5 text-sm font-medium text-white">
              <ShieldCheck size={16} />{t('hero_badge')}
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
              className="mt-5 text-4xl font-extrabold leading-[1.05] text-navy dark:text-white sm:text-6xl">{t('hero_title')}</motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}
              className="mt-5 max-w-xl text-lg text-slate-700 dark:text-slate-300 sm:text-xl">{t('hero_sub')}</motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-8"><VoiceButton big /></motion.div>
            <p className="mt-6 text-sm font-semibold text-slate-600 dark:text-slate-400">{t('voice_or')}</p>
            <motion.form initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}
              onSubmit={(e) => { e.preventDefault(); search({ q, cat: 'all', area: 'all', acc: [] }) }}
              className="mt-2 flex max-w-xl flex-col gap-2 rounded-3xl border border-white/80 bg-white/80 p-2 shadow-soft dark:border-white/10 dark:bg-slate-900/60 sm:flex-row">
              <label className="flex flex-1 items-center gap-3 px-4">
                <Search className="shrink-0 text-slate-500" size={22} />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search_ph')} aria-label={t('search_btn')}
                  className="w-full bg-transparent py-3 text-lg text-slate-900 placeholder:text-slate-500 focus:outline-none dark:text-slate-100" />
              </label>
              <button className="btn-primary !rounded-2xl px-8 text-lg">{t('search_btn')}</button>
            </motion.form>
          </div>
          <HeroStage />
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-6xl px-4">
        <div className="card p-5 sm:p-6">
          <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">{t('quick')}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {Object.keys(CATS).map((c) => (
              <motion.button key={c} whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }} onClick={() => search({ q: '', cat: c, area: 'all', acc: [] })}
                className="flex flex-col items-start gap-3 rounded-2xl border border-white/80 bg-white/60 p-4 text-left transition hover:bg-white/90 hover:shadow-soft dark:border-white/10 dark:bg-slate-900/50">
                <CatIcon cat={c} size={26} box="h-14 w-14" />
                <span className="font-bold leading-tight text-navy dark:text-white">{t('cat_' + c)}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <IndiaMap />

      <section className="mx-auto mt-16 max-w-3xl px-4"><AiAssistant /></section>

      <section className="mx-auto mt-16 max-w-6xl px-4">
        <h2 className="h2">{t('how_title')}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map(([Icon, ti, de], i) => (
            <div key={ti} className="card relative p-6">
              <span className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span>
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300"><Icon size={28} /></span>
              <h3 className="mt-4 text-xl font-bold text-navy dark:text-white">{t(ti)}</h3>
              <p className="mt-1 text-slate-700 dark:text-slate-300">{t(de)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4">
        <h2 className="h2">{t('featured')}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{featured.map((s) => <ServiceCard key={s.id} s={s} />)}</div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4">
        <div className="rounded-3xl bg-navy/95 p-8 text-white shadow-lift backdrop-blur sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">{t('promise_title')}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[[Accessibility, 'p1'], [Languages, 'p2'], [MapPinned, 'p3']].map(([Icon, k]) => (
              <div key={k} className="rounded-2xl border border-white/15 bg-white/10 p-5">
                <Icon size={28} className="text-teal-300" />
                <p className="mt-3 text-lg">{t(k)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
