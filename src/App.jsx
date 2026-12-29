import React, { useState, useCallback, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SelectedWork from './components/SelectedWork'
import About from './components/About'
import Rates from './components/Rates'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AdminModal from './components/AdminModal'
import Toast from './components/Toast'
import {
  loadPortfolioData,
  savePortfolioData,
  resetPortfolioData,
} from './utils/storage'

export default function App() {
  const [data, setData] = useState(() => loadPortfolioData())
  const [adminOpen, setAdminOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type })
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
    }, 2800)
  }, [])

  const handleUpdateData = useCallback((nextData) => {
    const ok = savePortfolioData(nextData)
    setData(nextData)
    return ok
  }, [])

  const handleResetData = useCallback(() => {
    const defaults = resetPortfolioData()
    setData(defaults)
    return defaults
  }, [])

  return (
    <div className="min-h-screen bg-[#070709] text-white selection:bg-[#E5A93C]/30 selection:text-[#F5C35E]">
      <Navbar profile={data.profile} onOpenAdmin={() => setAdminOpen(true)} />

      <main>
        <Hero profile={data.profile} />
        <SelectedWork videos={data.videos} />
        <About />
        <Rates rates={data.rates} profile={data.profile} />
        <Contact profile={data.profile} rates={data.rates} onNotify={notify} />
      </main>

      <Footer profile={data.profile} />

      <AdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        data={data}
        onUpdateData={handleUpdateData}
        onResetData={handleResetData}
        onNotify={notify}
      />

      <Toast toast={toast} />
    </div>
  )
}
