import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { dict, LANGS } from './i18n'
import { speak } from './voice.js'
import services from './data/services.json'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d } catch { return d } }
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* storage unavailable */ } }
const SIZE = { md: '100%', lg: '115%', xl: '130%' }
const nameOf = (id) => services.find((s) => s.id === id)?.name || ''

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => load('ac_lang', 'en'))
  const [dark, setDark] = useState(() => load('ac_dark', false))
  const [textSize, setTextSize] = useState(() => load('ac_size', 'md'))
  const [contrast, setContrast] = useState(() => load('ac_contrast', false))
  const [voiceReplies, setVoiceReplies] = useState(() => load('ac_voice_replies', true))
  const [caption, setCaption] = useState('')
  const [page, setPage] = useState('home')
  const [sel, setSel] = useState(null)
  const [plan, setPlan] = useState(() => load('ac_plan', []))
  const [checks, setChecks] = useState(() => load('ac_checks', {}))
  const [fq, setFq] = useState({ q: '', cat: 'all', area: 'all', acc: [] })
  const timer = useRef(null)
  const [region, setRegionState] = useState(() => load('ac_region', 'TN'))
  const ui = LANGS.find((l) => l.code === lang)?.ui || 'en'

  useEffect(() => save('ac_lang', lang), [lang])
  useEffect(() => save('ac_dark', dark), [dark])
  useEffect(() => save('ac_size', textSize), [textSize])
  useEffect(() => save('ac_contrast', contrast), [contrast])
  useEffect(() => save('ac_voice_replies', voiceReplies), [voiceReplies])
  useEffect(() => save('ac_region', region), [region])
  useEffect(() => save('ac_plan', plan), [plan])
  useEffect(() => save('ac_checks', checks), [checks])
  useEffect(() => {
    const h = document.documentElement
    h.classList.toggle('dark', dark)
    h.classList.toggle('hc', contrast)
    h.lang = lang
    h.dir = ui === 'ur' ? 'rtl' : 'ltr'
    h.style.fontSize = SIZE[textSize] || '100%'
  }, [dark, contrast, lang, textSize, ui])

  const t = (k) => dict[ui]?.[k] ?? dict.en[k] ?? k

  // Every response is shown as a caption (for deaf users and screen readers) and spoken aloud when enabled.
  const announce = (msg, force = false) => {
    setCaption(msg)
    if (voiceReplies || force) speak(msg, lang)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCaption(''), 8000)
  }
  const go = (p, id) => { if (id !== undefined) setSel(id); setPage(p); window.scrollTo({ top: 0 }) }
  const search = (patch) => { setFq((f) => ({ ...f, ...patch })); go('find') }
  const setRegion = (code) => { setRegionState(code); setFq((f) => ({ ...f, area: 'all' })) }
  const pickRegion = (code) => { setRegion(code); go('find') }
  const addPlan = (id) => {
    if (plan.includes(id)) return
    setPlan((p) => [...p, id])
    announce(`${nameOf(id)}: ${t('added').replace('✓', '').trim()}`)
  }
  const removePlan = (id) => {
    setPlan((p) => p.filter((x) => x !== id))
    setChecks((c) => Object.fromEntries(Object.entries(c).filter(([k]) => !k.startsWith(id + ':'))))
    announce(`${nameOf(id)}: ${t('remove')}`)
  }
  const toggle = (key) => setChecks((c) => ({ ...c, [key]: !c[key] }))

  return (
    <Ctx.Provider value={{ lang, setLang, dark, setDark, textSize, setTextSize, contrast, setContrast, voiceReplies, setVoiceReplies, caption, setCaption, announce, page, sel, go, t, plan, addPlan, removePlan, checks, toggle, fq, setFq, search, services, region, setRegion, pickRegion, partial: ui !== lang }}>
      {children}
    </Ctx.Provider>
  )
}
