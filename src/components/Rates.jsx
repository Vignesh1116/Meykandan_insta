import React from 'react'
import { ArrowUpRight, Check, Mail, Star } from 'lucide-react'
import Reveal from './Reveal'
import { buildEmailBookingUrl, formatINR } from '../utils/storage'

export default function Rates({ rates, profile }) {
  return (
    <section id="rates" className="relative py-20 sm:py-28 border-t border-white/[0.06]">
      <div
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2 top-24 w-[600px] h-[340px] rounded-full gold-glow-orb blur-3xl opacity-30 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.2em] text-[#E5A93C] uppercase">
              Brand Partnerships
            </span>
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-wide text-white mt-2 uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Collaboration <span className="gold-text-gradient">Rate Card</span>
            </h2>
            <p className="text-[#A1A1AA] mt-3 text-sm sm:text-base">
              Transparent INR packages crafted for D2C brands, apps, spiritual/travel gear,
              and regional launches targeting Tamil audiences.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {rates.map((pkg, idx) => {
            const isPopular = Boolean(pkg.popular)
            const formattedPrice = formatINR(pkg.price)
            const subject = `Booking Inquiry: ${pkg.name} (${formattedPrice})`
            const body = [
              `Hi ${profile.brandName},`,
              '',
              `I would like to book the "${pkg.name}" package (${formattedPrice}${pkg.period ? ` - ${pkg.period}` : ''}).`,
              '',
              'Brand / Company: ',
              'Campaign Timeline: ',
              'Details / Goals: ',
              '',
              'Please share available dates and next steps.',
            ].join('\n')
            const mailUrl = buildEmailBookingUrl(profile, subject, body)

            return (
              <Reveal key={pkg.id} delay={idx * 100} className="flex">
                <div
                  className={`relative w-full rounded-3xl p-6 sm:p-7 flex flex-col card-gold-hover ${
                    isPopular
                      ? 'bg-gradient-to-b from-[#1d180e] via-[#121116] to-[#0f0f13] border-2 border-[#E5A93C]/75 popular-glow'
                      : 'glass-card'
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-[#E5A93C] to-[#F5C35E] text-[#070709] text-xs font-extrabold tracking-wider uppercase shadow-[0_0_24px_rgba(229,169,60,0.45)] whitespace-nowrap">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      Most Popular
                    </div>
                  )}

                  <div className="mb-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className="text-2xl font-bold text-white tracking-wide uppercase"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {pkg.name}
                      </h3>
                    </div>
                    {pkg.period && (
                      <span className="inline-block mt-1 text-xs font-semibold tracking-widest uppercase text-[#E5A93C]">
                        {pkg.period}
                      </span>
                    )}
                    {pkg.description && (
                      <p className="text-sm text-[#A1A1AA] mt-2.5 leading-relaxed">
                        {pkg.description}
                      </p>
                    )}
                  </div>

                  {/* Price */}
                  <div className="pb-5 mb-5 border-b border-white/[0.08]">
                    <div
                      className={`text-4xl sm:text-5xl font-bold tracking-tight ${
                        isPopular ? 'gold-text-gradient' : 'text-white'
                      }`}
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {formattedPrice}
                    </div>
                    <span className="text-xs text-[#A1A1AA] mt-1 block">
                      Inclusive of creative direction & native edit
                    </span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-7 flex-1">
                    {(pkg.features || []).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-sm text-[#d4d4d8]">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#E5A93C]/15 border border-[#E5A93C]/35 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-[#F5C35E] stroke-[3]" />
                        </span>
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={mailUrl}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-bold tracking-wide transition-all active:scale-[0.98] ${
                      isPopular
                        ? 'btn-gold'
                        : 'bg-white/[0.06] hover:bg-[#E5A93C] border border-[#E5A93C]/40 text-[#F5C35E] hover:text-[#070709]'
                    }`}
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    Book via Email
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>

        <p className="text-center text-xs sm:text-sm text-[#A1A1AA] mt-8">
          Final pricing may vary based on campaign scope, deliverables, and ad usage rights.
        </p>
      </div>
    </section>
  )
}
