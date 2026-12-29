import React, { useState } from 'react'
import {
  ArrowUpRight,
  Copy,
  Facebook,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from 'lucide-react'
import Reveal from './Reveal'
import { buildWhatsAppUrl, formatDisplayPhone, formatINR } from '../utils/storage'

export default function Contact({ profile, rates, onNotify }) {
  const [form, setForm] = useState({
    name: '',
    brand: '',
    packageName: rates[1]?.name || rates[0]?.name || 'Dedicated Reel Integration',
    message: '',
  })

  const displayPhone = formatDisplayPhone(profile)
  const telHref = `tel:+${profile.countryCode || '91'}${String(profile.whatsapp).replace(/\D/g, '')}`
  const directWaUrl = buildWhatsAppUrl(
    profile,
    `Hi ${profile.brandName}! I would like to discuss a brand collaboration.`
  )

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      onNotify?.('Email copied!', 'success')
    } catch {
      // Fallback for restricted in-app browsers
      const el = document.createElement('textarea')
      el.value = profile.email
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      onNotify?.('Email copied!', 'success')
    }
  }

  const buildInquiryText = () => {
    return [
      `Hi ${profile.brandName}!`,
      '',
      `Name: ${form.name.trim() || 'Not specified'}`,
      `Brand / Company: ${form.brand.trim() || 'Not specified'}`,
      `Interested Package: ${form.packageName}`,
      '',
      `Message: ${form.message.trim() || 'Looking forward to collaborating!'}`,
    ].join('\n')
  }

  const handleSendWhatsApp = () => {
    if (!form.name.trim()) {
      onNotify?.('Please enter your name first.', 'error')
      return
    }
    const url = buildWhatsAppUrl(profile, buildInquiryText())
    window.open(url, '_blank', 'noopener,noreferrer')
    onNotify?.('Opening WhatsApp inquiry…', 'success')
  }

  const handleSendEmail = () => {
    if (!form.name.trim()) {
      onNotify?.('Please enter your name first.', 'error')
      return
    }
    const subject = `Collaboration Inquiry — ${form.brand.trim() || form.name.trim()} (${form.packageName})`
    const body = buildInquiryText()
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    onNotify?.('Opening your email app…', 'info')
  }

  return (
    <section id="contact" className="relative py-20 sm:py-28 border-t border-white/[0.06]">
      <div
        aria-hidden="true"
        className="absolute left-0 bottom-0 w-[420px] h-[420px] rounded-full gold-glow-orb blur-3xl opacity-30 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold tracking-[0.2em] text-[#E5A93C] uppercase">
              Contact &amp; Bookings
            </span>
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-wide text-white mt-2 uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Let&apos;s tell your <span className="gold-text-gradient">story.</span>
            </h2>
            <p className="text-[#A1A1AA] mt-3 text-sm sm:text-base">
              Fast response on WhatsApp &amp; Email. Share your campaign goal and let&apos;s build
              a high-retention Tamil narrative around your brand.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Direct Contact Card */}
          <Reveal className="lg:col-span-5">
            <div className="glass-card rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h3
                  className="text-2xl font-bold text-white tracking-wide uppercase"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Direct Channels
                </h3>

                {/* Email Box */}
                <div className="p-4 rounded-2xl bg-[#0b0b0f] border border-white/[0.08] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#E5A93C]/12 border border-[#E5A93C]/25 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#F5C35E]" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA] block">
                        Email
                      </span>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-sm font-medium text-white hover:text-[#F5C35E] transition-colors truncate block"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy email"
                    aria-label="Copy email address"
                    className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-[#E5A93C]/20 border border-white/[0.08] text-[#F5C35E] transition-colors shrink-0 cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                {/* WhatsApp & Call Box */}
                <div className="p-4 rounded-2xl bg-[#0b0b0f] border border-white/[0.08] space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E5A93C]/12 border border-[#E5A93C]/25 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#F5C35E]" />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA] block">
                        WhatsApp &amp; Call
                      </span>
                      <a
                        href={telHref}
                        className="text-sm sm:text-base font-semibold text-white hover:text-[#F5C35E] transition-colors"
                      >
                        {displayPhone}
                      </a>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={directWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#E5A93C] to-[#F5C35E] text-[#070709] text-xs font-bold hover:brightness-110 transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href={telHref}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white text-xs font-semibold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#F5C35E]" />
                      Call Now
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-white/[0.08]">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA] block mb-3">
                  Follow Across Platforms
                </span>
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                  <a
                    href={profile.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-[#E5A93C]/15 border border-white/[0.08] hover:border-[#E5A93C]/40 text-[11px] sm:text-xs font-semibold text-white transition-all"
                  >
                    <Instagram className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#F5C35E]" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={profile.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-[#E5A93C]/15 border border-white/[0.08] hover:border-[#E5A93C]/40 text-[11px] sm:text-xs font-semibold text-white transition-all"
                  >
                    <Youtube className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#F5C35E]" />
                    <span>Shorts</span>
                  </a>
                  <a
                    href={profile.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-[#E5A93C]/15 border border-white/[0.08] hover:border-[#E5A93C]/40 text-[11px] sm:text-xs font-semibold text-white transition-all"
                  >
                    <Facebook className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#F5C35E]" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Working Quick Inquiry Form */}
          <Reveal className="lg:col-span-7" delay={100}>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSendEmail()
              }}
              className="glass-card rounded-3xl p-6 sm:p-7 space-y-4 h-full flex flex-col justify-between"
            >
              <div className="space-y-4">
                <h3
                  className="text-2xl font-bold text-white tracking-wide uppercase"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Quick Campaign Inquiry
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="e.g. Karthik Raja"
                      className="w-full px-4 py-3 rounded-xl bg-[#0b0b0f] border border-white/[0.1] text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-[#E5A93C]/70 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                      Brand / Company
                    </label>
                    <input
                      type="text"
                      value={form.brand}
                      onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))}
                      placeholder="e.g. Kaveri Naturals"
                      className="w-full px-4 py-3 rounded-xl bg-[#0b0b0f] border border-white/[0.1] text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-[#E5A93C]/70 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Select Package
                  </label>
                  <select
                    value={form.packageName}
                    onChange={(e) => setForm((f) => ({ ...f, packageName: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#0b0b0f] border border-white/[0.1] text-white text-sm focus:outline-none focus:border-[#E5A93C]/70 transition-colors"
                  >
                    {rates.map((r) => (
                      <option key={r.id} value={r.name} className="bg-[#111115]">
                        {r.name} — {formatINR(r.price)}
                      </option>
                    ))}
                    <option value="Custom Campaign" className="bg-[#111115]">
                      Custom Campaign / Long-term Retainer
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Campaign Details
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Tell us about your product, launch timeline, and goals..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0b0b0f] border border-white/[0.1] text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-[#E5A93C]/70 transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="submit"
                  className="btn-gold inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-bold tracking-wide active:scale-[0.98] cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Book via Email
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </button>

                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-[#E5A93C]/40 text-[#F5C35E] text-sm font-bold tracking-wide active:scale-[0.98] transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
