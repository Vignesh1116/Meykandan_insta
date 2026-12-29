import React from 'react'
import { Clapperboard, Flame, ShieldCheck, Sparkles } from 'lucide-react'
import Reveal from './Reveal'

const FORMAT_TAGS = [
  'Tamil Storytelling',
  '9:16 AI Cinema',
  'Brand Integration',
  'High-Retention Reels',
]

const PILLARS = [
  {
    icon: Flame,
    title: 'Hook-Driven Pacing',
    text: 'Every episode is scripted for the crucial first 3 seconds with layered sound design and suspense beats.',
  },
  {
    icon: Clapperboard,
    title: 'Serialized Loyalty',
    text: 'Multi-part arcs like Irumudi: Sathiya Sodhanai turn casual scrollers into repeat viewers waiting for the next drop.',
  },
  {
    icon: ShieldCheck,
    title: 'Native Brand Recall',
    text: 'Products appear organically inside the story world — memorable, trusted, and free from jarring ad fatigue.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 border-t border-white/[0.06]">
      <div
        aria-hidden="true"
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full gold-glow-orb blur-3xl opacity-35 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative Column */}
          <Reveal className="lg:col-span-6">
            <span className="text-xs font-bold tracking-[0.2em] text-[#E5A93C] uppercase">
              About The Creator
            </span>
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-wide text-white mt-2 mb-6 uppercase leading-[1.06]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Behind <span className="gold-text-gradient">Meykandan Mysteries</span>
            </h2>

            <div className="space-y-4 text-[#A1A1AA] text-base sm:text-[17px] leading-relaxed">
              <p>
                <span className="text-white font-semibold">Meykandan Mysteries</span> blends
                rooted Tamil folklore, devotion, and survival suspense with next-generation
                AI cinema crafted natively for vertical 9:16 screens.
              </p>
              <p>
                When viewers stay gripped to find out what happens next — whether climbing
                the dark trails of <span className="text-[#F5C35E]">Irumudi: Sathiya Sodhanai</span>{' '}
                or decoding a rural temple legend — they pay real attention. That emotional
                investment makes brand integrations feel natural, credible, and unforgettable
                instead of skippable ads.
              </p>
            </div>

            {/* Format Tags */}
            <div className="flex flex-wrap gap-2.5 mt-7">
              {FORMAT_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#111115] border border-[#E5A93C]/28 text-xs sm:text-sm font-medium text-[#F5C35E]"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Right Highlight Cards Column */}
          <div className="lg:col-span-6 space-y-4">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={idx * 90}>
                  <div className="glass-card card-gold-hover rounded-2xl p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E5A93C]/20 to-[#E5A93C]/5 border border-[#E5A93C]/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#F5C35E]" />
                    </div>
                    <div>
                      <h3
                        className="text-xl font-bold text-white tracking-wide mb-1.5 uppercase"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
