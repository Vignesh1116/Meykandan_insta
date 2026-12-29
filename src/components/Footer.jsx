import React from 'react'
import BrandLogo from './BrandLogo'

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050507] pt-10 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <BrandLogo logoUrl={profile.logoUrl} brandName={profile.brandName} size="sm" />
          <div>
            <div
              className="text-sm font-bold tracking-[0.14em] text-white uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {profile.brandName}
            </div>
            <div className="text-xs text-[#A1A1AA]">
              Tamil AI Thriller &amp; Folklore • {profile.instagramHandle}
            </div>
          </div>
        </div>

        <p className="text-xs text-[#A1A1AA]">
          © {new Date().getFullYear()} {profile.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
