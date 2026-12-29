import React, { useState, useEffect } from 'react'
import {
  ArrowUpRight,
  BadgeIndianRupee,
  Flame,
  Mail,
  Settings,
  User,
} from 'lucide-react'
import BrandLogo from './BrandLogo'

const NAV_LINKS = [
  { id: 'work', label: 'Top Reels', href: '#work', icon: Flame },
  { id: 'about', label: 'About', href: '#about', icon: User },
  { id: 'rates', label: 'Rates', href: '#rates', icon: BadgeIndianRupee },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
]

export default function Navbar({ profile, onOpenAdmin }) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState('work')

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 28)

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0)

      // Determine active section cleanly
      if (y < 260) {
        setActiveId('top')
        return
      }
      let current = 'work'
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id)
        if (el) {
          const top = el.getBoundingClientRect().top
          if (top <= 160) current = link.id
        }
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Ultra-thin Metallic Gold Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-white/[0.03] pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#B88324] via-[#F5C35E] to-[#E5A93C] shadow-[0_0_12px_rgba(245,195,94,0.8)] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Floating Glassmorphic Taskbar */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-6xl mx-auto rounded-full px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300 floating-nav ${
            scrolled ? 'floating-nav-scrolled' : ''
          }`}
        >
          {/* Left: Glowing Circular Logo + Brand Title */}
          <a
            href="#top"
            className="flex items-center gap-2 sm:gap-2.5 group min-w-0 flex-1 md:flex-none pl-0.5"
          >
            <BrandLogo
              logoUrl={profile.logoUrl}
              brandName={profile.brandName}
              size="sm"
            />
            <div className="min-w-0 leading-tight">
              <span
                className="block font-bold text-[11px] sm:text-sm tracking-[0.12em] sm:tracking-[0.14em] text-white group-hover:text-[#F5C35E] transition-colors truncate"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {profile.brandName}
              </span>
              <span className="hidden lg:block text-[9px] font-semibold tracking-[0.22em] text-[#E5A93C]/80 uppercase">
                Tamil AI Thriller • Cinema
              </span>
            </div>
          </a>

          {/* Center: Sleek Scroll-Spy Pill Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 bg-black/35 border border-white/[0.06] rounded-full p-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-1.5 rounded-full text-xs lg:text-sm font-semibold tracking-wide transition-all duration-250 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#E5A93C]/22 to-[#F5C35E]/15 text-[#F5C35E] border border-[#E5A93C]/45 shadow-[0_0_16px_rgba(229,169,60,0.2)]'
                      : 'text-[#A1A1AA] border border-transparent hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* Right: Shimmer Gold CTA + Discreet Admin Settings */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pr-0.5">
            <a
              href="#contact"
              className="btn-gold inline-flex items-center gap-1 px-3 sm:px-4.5 py-2 rounded-full text-[11px] sm:text-sm font-bold tracking-wide active:scale-[0.97]"
            >
              <span>Collaborate</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
            </a>

            <button
              type="button"
              onClick={onOpenAdmin}
              title="Admin Settings"
              aria-label="Open Admin Dashboard"
              className="p-2 rounded-full bg-white/[0.05] hover:bg-[#E5A93C]/18 border border-white/[0.1] hover:border-[#E5A93C]/45 text-[#A1A1AA] hover:text-[#F5C35E] transition-all cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Bottom App Dock (optimized for Instagram in-app browser) */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 px-3 pt-2 pointer-events-none"
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <div className="pointer-events-auto max-w-sm mx-auto rounded-2xl px-2 py-1.5 floating-nav floating-nav-scrolled grid grid-cols-4 gap-1">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon
            const isActive = activeId === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[10px] font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'bg-[#E5A93C]/18 text-[#F5C35E] border border-[#E5A93C]/40'
                    : 'text-[#A1A1AA] border border-transparent hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.id === 'work' ? 'Reels' : link.label}</span>
              </a>
            )
          })}
        </div>
      </nav>
    </>
  )
}
