import { Phone, Accessibility, ExternalLink, LifeBuoy } from 'lucide-react'
import { useApp } from '../store.jsx'
import { A11yControls } from '../components/A11yPanel.jsx'
import VoiceButton from '../components/VoiceButton.jsx'

const EM = [['112', 'em_112'], ['108', 'em_108'], ['181', 'em_181'], ['1098', 'em_1098'], ['14567', 'em_14567'], ['14416', 'em_14416']]
const DIS = ['dis_udid', 'dis_travel', 'dis_app', 'dis_sign', 'dis_report']

export default function Support() {
  const { t, go } = useApp()
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="h2 flex items-center gap-2"><LifeBuoy className="text-accent" />{t('sup_title')}</h1>
      <p className="mt-2 text-slate-700 dark:text-slate-300">{t('sup_sub')}</p>
      <div className="card mt-5 p-4"><VoiceButton /></div>

      <h2 className="mt-8 text-xl font-bold text-navy dark:text-white">{t('sup_emerg')}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {EM.map(([n, k]) => (
          <a key={n} href={`tel:${n}`} className="card flex items-center gap-4 p-4 transition hover:shadow-lift">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-200"><Phone size={24} /></span>
            <span><span className="block text-2xl font-extrabold text-navy dark:text-white">{n}</span><span className="text-sm text-slate-700 dark:text-slate-300">{t(k)}</span></span>
          </a>
        ))}
      </div>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t('sup_verify')}</p>

      <section className="card mt-8 p-6">
        <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-navy dark:text-white"><Accessibility className="text-teal-700 dark:text-teal-400" />{t('sup_dis')}</h2>
        <ul className="space-y-3">{DIS.map((k) => <li key={k} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950">{t(k)}</li>)}</ul>
        <div className="mt-4 flex flex-wrap gap-3">
          <a className="btn-ghost" href="https://swavlambancard.gov.in" target="_blank" rel="noopener noreferrer"><ExternalLink size={18} />{t('sup_link')}</a>
          <button className="btn-primary" onClick={() => go('report')}>{t('report_title')}</button>
        </div>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="mb-3 text-xl font-bold text-navy dark:text-white">{t('sup_settings')}</h2>
        <A11yControls />
      </section>
    </div>
  )
}
