import React from 'react'
import { ArrowDownRight, Sparkles, TrendingUp, Users, Layers } from 'lucide-react'
import BrandLogo from './BrandLogo'

const STAT_ICONS = [Users, TrendingUp, Layers]

const EMBERS = [
  { left: '14%', bottom: '18%', size: 4, duration: '8s', delay: '0s' },
  { left: '26%', bottom: '12%', size: 3, duration: '9.5s', delay: '1.8s' },
  { left: '42%', bottom: '22%', size: 5, duration: '11s', delay: '0.6s' },
  { left: '58%', bottom: '14%', size: 3, duration: '8.8s', delay: '2.4s' },
  { left: '72%', bottom: '20%', size: 4, duration: '10.2s', delay: '1.1s' },
  { left: '84%', bottom: '16%', size: 3, duration: '9.1s', delay: '3.2s' },
]

export default function Hero({ profile }) {
  return (
    <section
      id="top"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      {/* Background cinematic ambiance + floating embers */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[520px] h-[520px] sm:w-[760px] sm:h-[760px] rounded-full gold-glow-orb blur-3xl opacity-75 animate-pulse-glow" />
        <div className="absolute inset-0 film-grain opacity-40" />
        {EMBERS.map((e, i) => (
          <span
            key={i}
            className="ember-particle"
            style={{
              left: e.left,
              bottom: e.bottom,
              width: `${e.size}px`,
              height: `${e.size}px`,
              animationDuration: e.duration,
              animationDelay: e.delay,
            }}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070709] to-transparent" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111115]/90 border border-[#E5A93C]/30 text-[#F5C35E] text-xs sm:text-sm font-medium tracking-wide mb-8 shadow-[0_0_24px_rgba(229,169,60,0.12)]">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>{profile.taglinePill}</span>
        </div>

        {/* Large Circular Glowing Logo with Rotating Orbit Ring */}
        <div className="flex justify-center mb-8 animate-float-slow">
          <div className="relative p-3 rounded-full border border-[#E5A93C]/20 bg-[#E5A93C]/[0.03] shadow-[0_0_90px_-10px_rgba(229,169,60,0.34)]">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-full border border-dashed border-[#F5C35E]/35 animate-slow-spin pointer-events-none"
            />
            <BrandLogo
              logoUrl={profile.logoUrl}
              brandName={profile.brandName}
              size="xl"
              glow
            />
          </div>
        </div>

        {/* Headline */}
        <h1
          className="text-[2.65rem] sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[0.04em] leading-[0.98] uppercase mb-5 sm:mb-6"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="text-white">STORIES THAT </span>
          <span className="animate-gold-flow">GRIP.</span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#A1A1AA] leading-relaxed mb-9">
          {profile.subheadline}
        </p>

        {/* Dual CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-14">
          <a
            href="#work"
            className="btn-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base tracking-wide active:scale-[0.98]"
          >
            Explore Featured Work
            <ArrowDownRight className="w-4 h-4 stroke-[2.5]" />
          </a>

          <a
            href="#rates"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#111115]/80 border border-[#E5A93C]/50 text-[#F5C35E] font-semibold text-sm sm:text-base tracking-wide hover:bg-[#E5A93C]/12 hover:border-[#F5C35E] active:scale-[0.98] transition-all"
          >
            View Collaboration Rates
          </a>
        </div>

        {/* Subtle Gold Hairline */}
        <div
          aria-hidden="true"
          className="h-px w-28 mx-auto mb-10 bg-gradient-to-r from-transparent via-[#E5A93C]/60 to-transparent"
        />

        {/* Live Stats Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {profile.stats.map((stat, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length]
            return (
              <div
                key={stat.id || idx}
                className="glass-card card-gold-hover rounded-2xl px-4 sm:px-5 py-4 sm:py-5 text-left flex flex-row items-center gap-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E5A93C]/12 border border-[#E5A93C]/25 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#F5C35E]" />
                </div>
                <div className="min-w-0">
                  <div
                    className="text-2xl sm:text-[26px] font-bold text-white tracking-wide leading-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-[#A1A1AA] mt-0.5 truncate">
                    {stat.label}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
