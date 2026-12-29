import React from 'react'
import { CheckCircle2, Info, AlertCircle } from 'lucide-react'

export default function Toast({ toast }) {
  if (!toast) return null

  const styles = {
    success: 'border-[#E5A93C]/50 text-white shadow-[0_12px_36px_rgba(229,169,60,0.2)]',
    info: 'border-white/15 text-white shadow-[0_12px_32px_rgba(0,0,0,0.6)]',
    error: 'border-red-500/50 text-red-100 shadow-[0_12px_32px_rgba(239,68,68,0.2)]',
  }

  const Icon =
    toast.type === 'error'
      ? AlertCircle
      : toast.type === 'info'
        ? Info
        : CheckCircle2

  return (
    <div
      className="fixed bottom-20 md:bottom-5 left-1/2 -translate-x-1/2 z-[120] px-4 w-full max-w-sm pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <div
        className={`flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#111115]/95 backdrop-blur-xl border ${styles[toast.type] || styles.success} transition-all duration-300`}
      >
        <Icon
          className={`w-4 h-4 shrink-0 ${
            toast.type === 'error' ? 'text-red-400' : 'text-[#F5C35E]'
          }`}
        />
        <span className="text-sm font-medium tracking-wide truncate">{toast.message}</span>
      </div>
    </div>
  )
}
