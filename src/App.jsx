import { AnimatePresence, motion } from 'framer-motion'
import { Home as HomeIcon, Search, ClipboardList, Flag, Sun, Moon, MapPin } from 'lucide-react'
import { useApp } from './store.jsx'
import Home from './pages/Home.jsx'
import Find from './pages/Find.jsx'
import Details from './pages/Details.jsx'
import Plan from './pages/Plan.jsx'
import Report from './pages/Report.jsx'

const PAGES = { home: Home, find: Find, details: Details, plan: Plan, report: Report }
const TABS = [['home', HomeIcon, 'nav_home'], ['find', Search, 'nav_find'], ['plan', ClipboardList, 'nav_plan'], ['report', Flag, 'nav_report']]

export default function App() {
  const { page, go, t, lang, setLang, dark, setDark, plan } = useApp()
  const Page = PAGES[page]
  const active = page === 'details' ? 'find' : page

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <button onClick={() => go('home')} className="flex items-center gap-2.5" aria-label={t('brand')}>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy text-teal-300"><MapPin size={22} /></span>
            <span className="text-lg font-extrabold tracking-tight text-navy dark:text-white">{t('brand')}</span>
          </button>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {TABS.map(([id, Icon, label]) => (
              <button key={id} onClick={() => go(id)} aria-current={active === id ? 'page' : undefined}
                className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${active === id ? 'bg-navy text-white' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'}`}>
                <Icon size={18} />{t(label)}
                {id === 'plan' && plan.length > 0 && <span className="rounded-full bg-accent px-2 text-xs text-white">{plan.length}</span>}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === 'en' ? 'ta' : 'en')} className="chip font-bold" aria-label="Switch language">
              {lang === 'en' ? 'தமிழ்' : 'English'}
            </button>
            <button onClick={() => setDark(!dark)} className="chip !px-3" aria-label="Toggle dark mode">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="pb-28 md:pb-0">
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            <Page />
          </motion.div>
        </AnimatePresence>

        <footer className="mt-16 bg-navy text-blue-100">
          <div className="mx-auto max-w-6xl px-4 py-10">
            <p className="text-lg font-bold text-white">{t('brand')}</p>
            <p className="mt-1">{t('footer')}</p>
            <p className="mt-4 rounded-xl bg-white/10 p-3 text-sm">{t('sample')}</p>
          </div>
        </footer>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 md:hidden" aria-label="Main">
        <div className="grid grid-cols-4">
          {TABS.map(([id, Icon, label]) => (
            <button key={id} onClick={() => go(id)} aria-current={active === id ? 'page' : undefined}
              className={`relative flex min-h-[64px] flex-col items-center justify-center gap-1 text-xs font-semibold ${active === id ? 'text-navy dark:text-teal-300' : 'text-slate-600 dark:text-slate-400'}`}>
              {active === id && <motion.span layoutId="tab" className="absolute inset-x-5 top-0 h-1 rounded-b-full bg-accent" />}
              <Icon size={22} />{t(label)}
              {id === 'plan' && plan.length > 0 && <span className="absolute right-[22%] top-2 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] text-white">{plan.length}</span>}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
