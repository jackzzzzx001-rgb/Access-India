import { useState } from 'react'
import { motion } from 'framer-motion'
import { Flag, CheckCircle2, Trash2 } from 'lucide-react'
import { useApp } from '../store.jsx'

const KEY = 'ac_reports'
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
const TYPES = [['closed', 'r_closed'], ['timing', 'r_timing'], ['wheel', 'r_wheel'], ['contact', 'r_contact']]

export default function Report() {
  const { t, services, sel, announce, region } = useApp()
  const [sid, setSid] = useState(sel ? String(sel) : '')
  const [type, setType] = useState('closed')
  const [note, setNote] = useState('')
  const [ok, setOk] = useState(false)
  const [list, setList] = useState(read)

  const persist = (l) => { setList(l); try { localStorage.setItem(KEY, JSON.stringify(l)) } catch { /* ignore */ } }
  const submit = (e) => {
    e.preventDefault()
    if (!sid) return
    const s = services.find((x) => x.id === Number(sid))
    persist([{ id: Date.now(), service: s.name, type, note, at: new Date().toISOString() }, ...list])
    setNote(''); setOk(true); announce(t('saved')); setTimeout(() => setOk(false), 3500)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="h2 flex items-center gap-2"><Flag className="text-accent" />{t('report_title')}</h1>
      <p className="mt-2 text-slate-700 dark:text-slate-300">{t('report_sub')}</p>

      <form onSubmit={submit} className="card mt-5 space-y-5 p-6">
        <label className="block">
          <span className="mb-1.5 block font-semibold">{t('service')}</span>
          <select required className="input" value={sid} onChange={(e) => setSid(e.target.value)}>
            <option value="">{t('select_service')}</option>
            {services.filter((s) => s.state === region || String(s.id) === sid).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
        <fieldset>
          <legend className="mb-2 font-semibold">{t('issue')}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {TYPES.map(([k, label]) => (
              <label key={k} className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 font-medium ${type === k ? 'border-teal-700 bg-teal-50 text-teal-950 dark:bg-teal-500/15 dark:text-teal-100' : 'border-slate-300 dark:border-slate-700'}`}>
                <input type="radio" name="type" className="h-5 w-5 accent-teal-700" checked={type === k} onChange={() => setType(k)} />{t(label)}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="mb-1.5 block font-semibold">{t('note')}</span>
          <textarea rows={3} className="input" value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
        <button className="btn-primary w-full">{t('submit')}</button>
        {ok && <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} role="status" className="flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 font-semibold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200"><CheckCircle2 size={20} />{t('saved')}</motion.p>}
      </form>

      {list.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-bold text-navy dark:text-white">{t('my_reports')}</h2>
          <ul className="mt-3 space-y-3">
            {list.map((r) => (
              <li key={r.id} className="card flex items-start justify-between gap-3 p-4">
                <div>
                  <p className="font-semibold">{r.service}</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{t(TYPES.find(([k]) => k === r.type)[1])}{r.note ? ` — ${r.note}` : ''}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{new Date(r.at).toLocaleString()}</p>
                </div>
                <button onClick={() => persist(list.filter((x) => x.id !== r.id))} className="chip !px-3" aria-label={t('remove')}><Trash2 size={18} /></button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
