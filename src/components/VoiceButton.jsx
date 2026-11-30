import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, Square } from 'lucide-react'
import { useApp } from '../store.jsx'
import { speechLang } from '../i18n'
import { parseVoice, parseCommand, countResults, speechSupported, describe } from '../voice.js'

// Voice-first input: tap, speak, and the app acts on what it hears.
function useVoice() {
  const { t, lang, search, go, page, sel, addPlan, services, announce, region, setRegion } = useApp()
  const [listening, setListening] = useState(false)
  const [heard, setHeard] = useState('')
  const [err, setErr] = useState('')
  const rec = useRef(null)

  const handle = (text) => {
    const c = parseCommand(text)
    const s = services.find((x) => x.id === sel)
    if (c === 'add' && page === 'details' && s) return addPlan(s.id)
    if (c === 'read' && page === 'details' && s) return announce(describe(s, t), true)
    if (c === 'plan') return go('plan')
    if (c === 'home') return go('home')
    const { state, ...f } = parseVoice(text)
    if (state) setRegion(state)
    announce(`${countResults(f, state || region)} ${t('results')}`)
    search(f)
  }

  const start = () => {
    if (listening) { rec.current?.stop(); return }
    setErr(''); setHeard('')
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    const r = new SR()
    r.lang = speechLang(lang)
    r.interimResults = true
    let final = ''
    r.onresult = (e) => {
      let txt = ''
      for (let i = 0; i < e.results.length; i++) txt += e.results[i][0].transcript
      final = txt; setHeard(txt)
    }
    r.onerror = (e) => setErr(e.error === 'not-allowed' ? t('voice_denied') : t('voice_error'))
    r.onend = () => {
      setListening(false)
      if (final.trim()) handle(final)
      setTimeout(() => setHeard(''), 5000)
    }
    rec.current = r
    setListening(true)
    try { r.start() } catch { setListening(false) }
  }
  return { supported: speechSupported(), listening, heard, err, start }
}

export default function VoiceButton({ big = false }) {
  const { t } = useApp()
  const v = useVoice()

  if (!v.supported) {
    return <p role="status" className={`rounded-2xl p-4 text-sm ${big ? 'bg-white/15 text-white' : 'bg-amber-50 text-amber-950 dark:bg-amber-500/10 dark:text-amber-100'}`}>{t('voice_unsupported')}</p>
  }
  const txt = big ? 'text-white' : 'text-slate-800 dark:text-slate-100'
  const Icon = v.listening ? Square : Mic
  return (
    <div className={`flex ${big ? 'flex-col items-start gap-4 sm:flex-row sm:items-center' : 'items-center gap-4'}`}>
      <div className="relative shrink-0">
        {v.listening && <motion.span className="absolute inset-0 rounded-full bg-orange-400/50" animate={{ scale: [1, 1.5], opacity: [0.7, 0] }} transition={{ repeat: Infinity, duration: 1.2 }} />}
        <motion.button whileTap={{ scale: 0.93 }} onClick={v.start} aria-pressed={v.listening} aria-label={v.listening ? t('voice_listening') : t('voice_tap')}
          className={`relative grid place-items-center rounded-full bg-accent text-white shadow-lift hover:bg-accent-dark ${big ? 'h-24 w-24' : 'h-14 w-14'}`}>
          <Icon size={big ? 40 : 24} />
        </motion.button>
      </div>
      <div className={txt} aria-live="polite">
        <p className={`font-bold ${big ? 'text-xl' : 'text-base'}`}>{v.listening ? t('voice_listening') : t('voice_tap')}</p>
        {v.heard ? <p className="mt-1">{t('voice_heard')}: <b>“{v.heard}”</b></p> : <p className={`mt-1 text-sm ${big ? 'text-blue-100' : 'text-slate-600 dark:text-slate-400'}`}>{t('voice_hint')}</p>}
        {v.err && <p className="mt-1 text-sm font-semibold text-orange-200">{v.err}</p>}
      </div>
    </div>
  )
}

// Floating microphone for pages without the big one (details, plan, report)
export function VoiceFab() {
  const { t } = useApp()
  const v = useVoice()
  if (!v.supported) return null
  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col items-end gap-2 md:bottom-6 md:right-6">
      {(v.listening || v.heard) && <p className="max-w-[70vw] rounded-2xl bg-navy px-4 py-2 text-sm text-white shadow-lift">{v.listening ? t('voice_listening') : `“${v.heard}”`}</p>}
      <motion.button whileTap={{ scale: 0.93 }} onClick={v.start} aria-pressed={v.listening} aria-label={v.listening ? t('voice_listening') : t('voice_tap')}
        className="grid h-16 w-16 place-items-center rounded-full bg-accent text-white shadow-lift hover:bg-accent-dark">
        {v.listening ? <Square size={26} /> : <Mic size={28} />}
      </motion.button>
    </div>
  )
}
