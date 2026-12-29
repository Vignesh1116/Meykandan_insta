import React, { useState, useEffect } from 'react'

export default function BrandLogo({ logoUrl, brandName = 'MEYKANDAN MYSTERIES', size = 'md', glow = false }) {
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    setImgFailed(false)
  }, [logoUrl])

  const sizeClasses = {
    sm: 'w-9 h-9 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-24 h-24 sm:w-28 sm:h-28 text-2xl',
    xl: 'w-28 h-28 sm:w-32 sm:h-32 text-3xl',
  }

  const showImage = Boolean(logoUrl) && !imgFailed

  return (
    <div className="relative inline-flex items-center justify-center shrink-0">
      {glow && (
        <div
          aria-hidden="true"
          className="absolute -inset-6 rounded-full gold-glow-orb animate-pulse-glow pointer-events-none"
        />
      )}
      <div
        className={`relative ${sizeClasses[size] || sizeClasses.md} rounded-full p-[2px] bg-gradient-to-br from-[#F5C35E] via-[#E5A93C] to-[#8C5E14] shadow-[0_0_24px_rgba(229,169,60,0.28)]`}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-[#0b0b0f] flex items-center justify-center">
          {showImage ? (
            <img
              src={logoUrl}
              alt={brandName}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover scale-[1.08]"
            />
          ) : (
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full"
              role="img"
              aria-label={`${brandName} monogram`}
            >
              <defs>
                <linearGradient id="mmGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5C35E" />
                  <stop offset="55%" stopColor="#E5A93C" />
                  <stop offset="100%" stopColor="#9C6A19" />
                </linearGradient>
                <radialGradient id="mmBgGrad" cx="50%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="#1d1810" />
                  <stop offset="100%" stopColor="#070709" />
                </radialGradient>
              </defs>
              <circle cx="50" cy="50" r="50" fill="url(#mmBgGrad)" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="url(#mmGoldGrad)"
                strokeWidth="1.4"
                strokeOpacity="0.45"
                strokeDasharray="3 3"
              />
              <text
                x="50"
                y="60"
                textAnchor="middle"
                fill="url(#mmGoldGrad)"
                style={{
                  fontFamily: "'Cinzel', 'Oswald', serif",
                  fontWeight: 800,
                  fontSize: '34px',
                  letterSpacing: '0.02em',
                }}
              >
                MM
              </text>
              <path
                d="M42 25 L50 18 L58 25"
                fill="none"
                stroke="url(#mmGoldGrad)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.7"
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  )
}
