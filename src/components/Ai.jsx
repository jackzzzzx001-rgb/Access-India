import { useState } from 'react'
import { Sparkles, Info, Loader2, Wand2 } from 'lucide-react'
import { useApp } from '../store.jsx'
import { LANGS } from '../i18n'
import { parseVoice } from '../voice.js'

async function callAi(body) {
  const r = await fetch('/api/assist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  if (!r.ok) throw new Error('unavailable')
  const data = await r.json()
  if (typeof data.answer !== 'string' || !data.answer) throw new Error('bad_response')
  return data
}

// On-device matching: works with no key and no network.
function localMatch(q, services, region) {
  const f = parseVoice(q)
  const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 2)
  const pool = services.filter((s) => s.state === (f.state || region))
  return pool
    .map((s) => {
      let n = words.filter((w) => `${s.name} ${s.type} ${s.desc} ${s.area}`.toLowerCase().includes(w)).length
      if (f.cat !== 'all' && s.cat === f.cat) n += 3
      if (f.area !== 'all' && s.area === f.area) n += 2
      n += f.acc.filter((a) => s.acc.includes(a)).length
      return { s, n }
    })
    .filter((x) => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 20).map((x) => x.s)
}

export function AiAssistant() {
  const { t, lang, region, services, go, announce } = useApp()
  const [q, setQ] = useState('')
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState(null)
  const speech = LANGS.find((l) => l.code === lang)?.speech || 'en-IN'

  const ask = async (e) => {
    e.preventDefault()
    if (!q.trim() || busy) return
    setBusy(true)
    const local = localMatch(q, services, region)
    const pool = local.length ? local : services.filter((s) => s.state === region).slice(0, 12)
    try {
      const data = await callAi({ mode: 'find', message: q, lang: speech, region, candidates: pool.map(({ id, name, cat, type, area, acc, hours }) => ({ id, name, cat, type, area, acc, hours })) })
      const items = (data.ids || []).map((id) => services.find((s) => s.id === id)).filter(Boolean)
      setRes({ ai: true, text: data.answer, items: items.length ? items : local.slice(0, 5) })
      announce(data.answer)
    } catch {
      setRes({ ai: false, text: '', items: local.slice(0, 5) })
    } finally { setBusy(false) }
  }

  return (
    <section className="card p-6">
      <h2 className="flex items-center gap-2 text-xl font-bold text-navy dark:text-white"><Sparkles className="text-accent" size={22} />{t('ai_title')}</h2>
      <form onSubmit={ask} className="mt-3 flex gap-2">
        <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('ai_ph')} aria-label={t('ai_ph')} />
        <button className="btn-primary" disabled={busy}>{busy ? <Loader2 className="animate-spin" size={20} /> : t('ai_ask')}</button>
      </form>
      {res && (
        <div className="mt-4 space-y-3" aria-live="polite">
          {res.ai
            ? <p className="rounded-2xl bg-teal-50/80 p-4 text-teal-950 dark:bg-teal-500/10 dark:text-teal-100">{res.text}</p>
            : <p role="status" className="flex items-start gap-2 rounded-2xl bg-slate-100/80 p-4 text-slate-800 dark:bg-slate-800/70 dark:text-slate-200"><Info size={20} className="mt-0.5 shrink-0" /><span>{t('ai_unavail')} {t('ai_local')}</span></p>}
          {res.items.length
            ? <ul className="space-y-2">{res.items.map((s) => (
                <li key={s.id}><button type="button" onClick={() => go('details', s.id)} className="w-full rounded-xl border border-white/70 bg-white/70 p-3 text-left hover:bg-white dark:border-white/10 dark:bg-slate-800/60 dark:hover:bg-slate-800">
                  <span className="block font-semibold text-navy dark:text-white">{s.name}</span><span className="text-sm text-slate-700 dark:text-slate-300">{s.type} · {s.area}</span></button></li>))}</ul>
            : <p className="text-slate-700 dark:text-slate-300">{t('ai_none')}</p>}
        </div>
      )}
    </section>
  )
}

export function ExplainBox({ s }) {
  const { t, lang, announce } = useApp()
  const [out, setOut] = useState(null)
  const [busy, setBusy] = useState(false)
  const speech = LANGS.find((l) => l.code === lang)?.speech || 'en-IN'
  const run = async () => {
    setBusy(true)
    const local = `${s.name}: ${s.type}, ${s.area}. ${t('hours')}: ${s.hours}. ${t('cost')}: ${s.cost}. ${t('docs')}: ${s.docs.join(', ')}.`
    try {
      const data = await callAi({ mode: 'explain', lang: speech, service: { name: s.name, type: s.type, area: s.area, hours: s.hours, cost: s.cost, docs: s.docs, acc: s.acc } })
      setOut({ ai: true, text: data.answer }); announce(data.answer)
    } catch { setOut({ ai: false, text: local }); announce(local) }
    finally { setBusy(false) }
  }
  return (
    <div className="card p-5">
      <button onClick={run} disabled={busy} className="btn-ghost">{busy ? <Loader2 className="animate-spin" size={18} /> : <Wand2 size={18} />}{t('explain_btn')}</button>
      {out && (
        <div className="mt-3" aria-live="polite">
          <p className="font-semibold text-navy dark:text-white">{t('explain_title')}</p>
          <p className="mt-1">{out.text}</p>
          {!out.ai && <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t('ai_unavail')}</p>}
        </div>
      )}
    </div>
  )
}
