import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useApp } from '../store.jsx'

function Switch({ on, onChange, label }) {
  return (
    <button role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-2 text-left font-medium dark:bg-slate-950">
      <span>{label}</span>
      <span className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? 'bg-teal-700' : 'bg-slate-400'}`}>
        <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
      </span>
    </button>
  )
}

export function A11yControls() {
  const { t, textSize, setTextSize, contrast, setContrast, voiceReplies, setVoiceReplies } = useApp()
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-sm font-semibold">{t('text_size')}</p>
        <div className="flex gap-2">
          {[['md', 'size_md'], ['lg', 'size_lg'], ['xl', 'size_xl']].map(([k, l]) => (
            <button key={k} onClick={() => setTextSize(k)} aria-pressed={textSize === k} className={`chip flex-1 justify-center ${textSize === k ? 'chip-on' : ''}`}>{t(l)}</button>
          ))}
        </div>
      </div>
      <Switch on={contrast} onChange={setContrast} label={t('contrast')} />
      <Switch on={voiceReplies} onChange={setVoiceReplies} label={t('voice_replies')} />
    </div>
  )
}

export default function A11yPanel({ onClose }) {
  const { t } = useApp()
  return (
    <motion.div role="dialog" aria-label={t('a11y_title')} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
      className="card absolute right-3 top-full z-50 mt-2 w-[min(92vw,360px)] space-y-4 p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-navy dark:text-white">{t('a11y_title')}</h2>
        <button onClick={onClose} className="chip !px-3" aria-label={t('close')}><X size={18} /></button>
      </div>
      <A11yControls />
    </motion.div>
  )
}
