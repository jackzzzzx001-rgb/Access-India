import { createContext, useContext, useEffect, useState } from 'react'
import { dict } from './i18n'
import services from './data/services.json'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d } catch { return d } }
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* storage unavailable */ } }

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => load('ac_lang', 'en'))
  const [dark, setDark] = useState(() => load('ac_dark', false))
  const [page, setPage] = useState('home')
  const [sel, setSel] = useState(null)
  const [plan, setPlan] = useState(() => load('ac_plan', []))
  const [checks, setChecks] = useState(() => load('ac_checks', {}))
  const [fq, setFq] = useState({ q: '', cat: 'all', area: 'all', acc: [] })

  useEffect(() => save('ac_lang', lang), [lang])
  useEffect(() => save('ac_dark', dark), [dark])
  useEffect(() => save('ac_plan', plan), [plan])
  useEffect(() => save('ac_checks', checks), [checks])
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.lang = lang
  }, [dark, lang])

  const t = (k) => dict[lang][k] ?? dict.en[k] ?? k
  const go = (p, id) => { if (id !== undefined) setSel(id); setPage(p); window.scrollTo({ top: 0 }) }
  const search = (patch) => { setFq((f) => ({ ...f, ...patch })); go('find') }
  const addPlan = (id) => setPlan((p) => (p.includes(id) ? p : [...p, id]))
  const removePlan = (id) => {
    setPlan((p) => p.filter((x) => x !== id))
    setChecks((c) => Object.fromEntries(Object.entries(c).filter(([k]) => !k.startsWith(id + ':'))))
  }
  const toggle = (key) => setChecks((c) => ({ ...c, [key]: !c[key] }))

  return (
    <Ctx.Provider value={{ lang, setLang, dark, setDark, page, sel, go, t, plan, addPlan, removePlan, checks, toggle, fq, setFq, search, services }}>
      {children}
    </Ctx.Provider>
  )
}
