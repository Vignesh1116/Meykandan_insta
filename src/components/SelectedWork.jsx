import React, { useState, useMemo } from 'react'
import { ArrowUpRight, Eye, Film, Flame, Play, Youtube } from 'lucide-react'
import Reveal from './Reveal'
import { parseViewsCount } from '../utils/storage'

function VideoCard({ video, rank }) {
  const [imgError, setImgError] = useState(false)
  const hasImage = Boolean(video.thumbnailUrl) && !imgError

  return (
    <article className="group relative rounded-2xl overflow-hidden bg-[#111115] border border-white/[0.08] card-gold-hover flex flex-col">
      {/* 9:16 Vertical Visual Container */}
      <div className="relative reel-sheen aspect-[9/16] w-full overflow-hidden bg-[#0a0a0e]">
        {hasImage ? (
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover brightness-[0.94] transition-all duration-700 ease-out group-hover:scale-[1.08] group-hover:brightness-110"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${
              video.accent || 'from-[#2A1C0A] via-[#111115] to-[#070709]'
            } relative flex flex-col items-center justify-center p-6 transition-transform duration-700 ease-out group-hover:scale-105`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 42%, rgba(229,169,60,0.4) 0%, transparent 60%)',
              }}
            />
            <Film className="w-14 h-14 text-[#E5A93C]/50" />
            <span className="mt-3 text-[11px] font-semibold tracking-[0.22em] text-[#F5C35E]/75 uppercase">
              9:16 AI Cinema
            </span>
          </div>
        )}

        {/* Cinematic vignette + readable bottom scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-[#070709]/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#070709] via-[#070709]/70 to-transparent"
        />

        {/* Subtle golden center play halo on hover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-400 pointer-events-none z-[3]"
        >
          <div className="w-16 h-16 rounded-full bg-[#070709]/70 backdrop-blur-md border-2 border-[#F5C35E]/85 flex items-center justify-center shadow-[0_0_40px_rgba(229,169,60,0.6)]">
            <Play className="w-6 h-6 text-[#F5C35E] fill-[#F5C35E] ml-0.5" />
          </div>
        </div>

        {/* Bottom Accent Hairline on Hover */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5C35E] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[4]"
        />

        {/* Top Badges */}
        <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2 z-[3]">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#E5A93C] to-[#F5C35E] text-[#070709] text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase shadow-[0_4px_18px_rgba(229,169,60,0.45)]">
            <Flame className="w-3 h-3 fill-current shrink-0" />
            #{rank} Top Reel
          </span>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#070709]/85 backdrop-blur-md border border-white/15 text-[11px] font-bold text-white shrink-0">
            <Eye className="w-3 h-3 text-[#F5C35E]" />
            {video.views}
          </span>
        </div>

        {/* Bottom Metadata, Title & Actions */}
        <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex flex-col gap-3 z-[3]">
          <span className="text-[10px] font-bold tracking-[0.18em] text-[#F5C35E] uppercase">
            {video.seriesLabel || video.category}
          </span>

          <h3
            className="text-lg sm:text-[21px] font-bold text-white leading-[1.16] tracking-wide line-clamp-3 group-hover:text-[#F5C35E] transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {video.title}
          </h3>

          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <a
              href={video.reelUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#E5A93C] to-[#F5C35E] text-[#070709] text-xs font-bold hover:brightness-110 transition-all shadow-[0_6px_18px_rgba(229,169,60,0.25)]"
            >
              <Play className="w-3 h-3 fill-current shrink-0" />
              Watch Reel
              <ArrowUpRight className="w-3 h-3 shrink-0" />
            </a>
            <a
              href={video.shortsUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl bg-white/[0.09] hover:bg-white/[0.16] border border-white/15 text-white text-xs font-semibold backdrop-blur-md transition-colors"
            >
              <Youtube className="w-3.5 h-3.5 text-[#F5C35E] shrink-0" />
              Shorts
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function SelectedWork({ videos }) {
  // Always showcase the top 3 highest-viewed reels
  const topThreeVideos = useMemo(() => {
    return [...videos]
      .sort((a, b) => parseViewsCount(b.views) - parseViewsCount(a.views))
      .slice(0, 3)
  }, [videos])

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2 top-10 w-[560px] h-[280px] rounded-full gold-glow-orb blur-3xl opacity-25 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.22em] text-[#E5A93C] uppercase">
                <Flame className="w-3.5 h-3.5" />
                Top 3 Viewed Reels
              </span>
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-wide text-white mt-2 uppercase"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Stories in the <span className="gold-text-gradient">spotlight.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] mt-2 max-w-xl">
                Our highest-performing 9:16 Tamil thrillers ranked by audience reach.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111115] border border-[#E5A93C]/30 text-xs font-semibold text-[#F5C35E] w-fit">
              <Flame className="w-3.5 h-3.5 fill-current" />
              Featured Highlights
            </div>
          </div>
        </Reveal>

        {topThreeVideos.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-[#A1A1AA]">
            No reels added yet. Add your top 3 reels from the Admin dashboard.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 max-w-[380px] sm:max-w-none mx-auto">
            {topThreeVideos.map((video, idx) => (
              <Reveal key={video.id} delay={idx * 80}>
                <VideoCard video={video} rank={idx + 1} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
