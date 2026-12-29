import React, { useState, useEffect } from 'react'
import {
  BadgeIndianRupee,
  Film,
  Lock,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  UserCircle,
  X,
} from 'lucide-react'
import { ADMIN_PASSCODE } from '../data/defaultData'
import { readImageAsDataUrl, verifyAdminPasscodeCloud } from '../utils/storage'
import BrandLogo from './BrandLogo'

const TABS = [
  { id: 'videos', label: 'Top Reels', icon: Film },
  { id: 'rates', label: 'Rates', icon: BadgeIndianRupee },
  { id: 'profile', label: 'Profile & Logo', icon: UserCircle },
]

export default function AdminModal({
  isOpen,
  onClose,
  data,
  onUpdateData,
  onResetData,
  onNotify,
}) {
  const [unlocked, setUnlocked] = useState(false)
  const [verifiedPasscode, setVerifiedPasscode] = useState('')
  const [passcode, setPasscode] = useState('')
  const [passError, setPassError] = useState('')
  const [busy, setBusy] = useState(false)
  const [activeTab, setActiveTab] = useState('videos')

  // Local working draft synced when modal opens
  const [draft, setDraft] = useState(data)

  useEffect(() => {
    if (isOpen) {
      setDraft(data)
      setPassError('')
    }
  }, [isOpen, data])

  if (!isOpen) return null

  const handleUnlock = async (e) => {
    e.preventDefault()
    const trimmed = passcode.trim()
    if (!trimmed) return
    setBusy(true)
    setPassError('')
    const res = await verifyAdminPasscodeCloud(trimmed)
    setBusy(false)

    const valid = res.offline ? trimmed === ADMIN_PASSCODE : res.ok
    if (valid) {
      setUnlocked(true)
      setVerifiedPasscode(trimmed)
      setPasscode('')
      setPassError('')
      onNotify?.(
        res.offline ? 'Admin unlocked (offline mode).' : 'Admin unlocked (live cloud sync).',
        'success'
      )
    } else {
      setPassError('Incorrect passcode. Please try again.')
    }
  }

  const commit = async (nextDraft, message = 'Saved live for all visitors!') => {
    setDraft(nextDraft)
    setBusy(true)
    const res = await onUpdateData(nextDraft, verifiedPasscode)
    setBusy(false)
    if (res?.ok) {
      onNotify?.(message, 'success')
    } else if (res?.reason === 'invalid_passcode') {
      onNotify?.('Invalid passcode — please unlock again.', 'error')
    } else {
      onNotify?.('Saved locally (cloud sync unavailable right now).', 'info')
    }
  }

  /* ---- VIDEOS CRUD ---- */
  const addVideo = () => {
    const newItem = {
      id: `vid-${Date.now()}`,
      title: 'New Thriller Episode',
      views: '10K',
      category: 'Folklore & Mystery',
      seriesLabel: 'NEW DROP',
      thumbnailUrl: '',
      reelUrl: draft.profile.instagramUrl || '',
      shortsUrl: draft.profile.youtubeUrl || '',
      accent: 'from-[#2A1C0A] via-[#111115] to-[#070709]',
    }
    setDraft((d) => ({ ...d, videos: [newItem, ...d.videos] }))
  }

  const updateVideo = (id, patch) => {
    setDraft((d) => ({
      ...d,
      videos: d.videos.map((v) => (v.id === id ? { ...v, ...patch } : v)),
    }))
  }

  const deleteVideo = (id) => {
    setDraft((d) => ({ ...d, videos: d.videos.filter((v) => v.id !== id) }))
  }

  const handleVideoThumbUpload = async (id, file) => {
    if (!file) return
    try {
      const dataUrl = await readImageAsDataUrl(file, 720)
      updateVideo(id, { thumbnailUrl: dataUrl })
      onNotify?.('Thumbnail loaded — click Save Changes.', 'info')
    } catch {
      onNotify?.('Could not read thumbnail image.', 'error')
    }
  }

  /* ---- RATES CRUD ---- */
  const updateRate = (id, patch) => {
    setDraft((d) => ({
      ...d,
      rates: d.rates.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }))
  }

  const togglePopular = (id) => {
    setDraft((d) => ({
      ...d,
      rates: d.rates.map((r) => ({ ...r, popular: r.id === id ? !r.popular : false })),
    }))
  }

  /* ---- PROFILE & LOGO ---- */
  const updateProfile = (patch) => {
    setDraft((d) => ({ ...d, profile: { ...d.profile, ...patch } }))
  }

  const updateStat = (index, patch) => {
    setDraft((d) => {
      const nextStats = d.profile.stats.map((s, idx) =>
        idx === index ? { ...s, ...patch } : s
      )
      return { ...d, profile: { ...d.profile, stats: nextStats } }
    })
  }

  const handleLogoUpload = async (file) => {
    if (!file) return
    try {
      const dataUrl = await readImageAsDataUrl(file, 512)
      updateProfile({ logoUrl: dataUrl })
      onNotify?.('Logo uploaded — click Save Changes.', 'info')
    } catch {
      onNotify?.('Could not read logo file.', 'error')
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Admin Dashboard"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] rounded-3xl bg-[#0e0e12] border border-white/[0.12] shadow-[0_32px_90px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/[0.08] bg-[#111115]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E5A93C]/15 border border-[#E5A93C]/35 flex items-center justify-center">
              <Lock className="w-4 h-4 text-[#F5C35E]" />
            </div>
            <div>
              <h2
                className="text-lg font-bold tracking-wider text-white uppercase leading-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Admin Dashboard
              </h2>
              <span className="text-[11px] text-[#A1A1AA]">
                Live Supabase cloud sync — updates all visitors
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Admin Dashboard"
            className="p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Passcode Gate */}
        {!unlocked ? (
          <form
            onSubmit={handleUnlock}
            className="p-6 sm:p-10 flex flex-col items-center text-center max-w-md mx-auto w-full"
          >
            <BrandLogo
              logoUrl={data.profile.logoUrl}
              brandName={data.profile.brandName}
              size="lg"
              glow
            />
            <h3
              className="text-2xl font-bold text-white uppercase tracking-wide mt-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Creator Access Only
            </h3>
            <p className="text-sm text-[#A1A1AA] mt-1.5 mb-6">
              Enter your passcode to manage top reels, rates, and logo.
            </p>

            <input
              type="password"
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value)
                setPassError('')
              }}
              placeholder="Enter passcode"
              autoFocus
              className="w-full px-4 py-3 rounded-xl bg-[#070709] border border-white/[0.12] text-white text-center tracking-widest text-sm focus:outline-none focus:border-[#E5A93C] transition-colors"
            />
            {passError && (
              <p className="text-xs text-red-400 mt-2">{passError}</p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full mt-4 py-3 rounded-full bg-gradient-to-r from-[#E5A93C] to-[#F5C35E] text-[#070709] text-sm font-bold tracking-wide hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
            >
              {busy ? 'Verifying…' : 'Unlock Dashboard'}
            </button>
          </form>
        ) : (
          <>
            {/* Tabs Bar */}
            <div className="px-4 sm:px-6 pt-3 pb-0 border-b border-white/[0.08] bg-[#111115]/60 flex items-center gap-1 overflow-x-auto">
              {TABS.map((t) => {
                const Icon = t.icon
                const active = activeTab === t.id
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-[#E5A93C] text-[#F5C35E]'
                        : 'border-transparent text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {t.label}
                  </button>
                )
              })}
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {/* TAB: VIDEOS */}
              {activeTab === 'videos' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs sm:text-sm text-[#A1A1AA]">
                      Manage your 9:16 Reels &amp; Shorts ({draft.videos.length} episodes)
                    </p>
                    <button
                      type="button"
                      onClick={addVideo}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E5A93C]/15 hover:bg-[#E5A93C]/25 border border-[#E5A93C]/40 text-[#F5C35E] text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Episode
                    </button>
                  </div>

                  {draft.videos.map((v) => (
                    <div
                      key={v.id}
                      className="p-4 rounded-2xl bg-[#14141a] border border-white/[0.08] space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <input
                          type="text"
                          value={v.title}
                          onChange={(e) => updateVideo(v.id, { title: e.target.value })}
                          placeholder="Episode Title"
                          className="flex-1 px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-sm font-semibold focus:outline-none focus:border-[#E5A93C]"
                        />
                        <button
                          type="button"
                          onClick={() => deleteVideo(v.id)}
                          aria-label="Delete episode"
                          className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <input
                          type="text"
                          value={v.views}
                          onChange={(e) => updateVideo(v.id, { views: e.target.value })}
                          placeholder="Views (e.g. 200K)"
                          className="px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                        />
                        <select
                          value={v.category}
                          onChange={(e) => updateVideo(v.id, { category: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                        >
                          <option value="Irumudi Series">Irumudi Series</option>
                          <option value="Folklore & Mystery">Folklore &amp; Mystery</option>
                        </select>
                        <input
                          type="text"
                          value={v.seriesLabel || ''}
                          onChange={(e) => updateVideo(v.id, { seriesLabel: e.target.value })}
                          placeholder="Tag (e.g. IRUMUDI • PART 01)"
                          className="px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          type="url"
                          value={v.reelUrl}
                          onChange={(e) => updateVideo(v.id, { reelUrl: e.target.value })}
                          placeholder="Instagram Reel URL"
                          className="px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                        />
                        <input
                          type="url"
                          value={v.shortsUrl}
                          onChange={(e) => updateVideo(v.id, { shortsUrl: e.target.value })}
                          placeholder="YouTube Shorts URL"
                          className="px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
                        <input
                          type="url"
                          value={v.thumbnailUrl}
                          onChange={(e) => updateVideo(v.id, { thumbnailUrl: e.target.value })}
                          placeholder="Thumbnail Image URL (or upload file)"
                          className="flex-1 px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                        />
                        <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-medium text-white cursor-pointer shrink-0">
                          <Upload className="w-3.5 h-3.5 text-[#F5C35E]" />
                          Upload 9:16
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleVideoThumbUpload(v.id, e.target.files?.[0])}
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB: RATES */}
              {activeTab === 'rates' && (
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-[#A1A1AA]">
                    Edit your brand collaboration packages, INR prices, features, and Popular badge.
                  </p>
                  {draft.rates.map((r) => (
                    <div
                      key={r.id}
                      className="p-4 rounded-2xl bg-[#14141a] border border-white/[0.08] space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <input
                          type="text"
                          value={r.name}
                          onChange={(e) => updateRate(r.id, { name: e.target.value })}
                          placeholder="Package Title"
                          className="sm:col-span-1 px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-sm font-semibold focus:outline-none focus:border-[#E5A93C]"
                        />
                        <input
                          type="number"
                          value={r.price}
                          onChange={(e) => updateRate(r.id, { price: Number(e.target.value) })}
                          placeholder="Price in INR"
                          className="px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-sm focus:outline-none focus:border-[#E5A93C]"
                        />
                        <input
                          type="text"
                          value={r.period || ''}
                          onChange={(e) => updateRate(r.id, { period: e.target.value })}
                          placeholder="Label (e.g. Per Reel)"
                          className="px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-sm focus:outline-none focus:border-[#E5A93C]"
                        />
                      </div>

                      <input
                        type="text"
                        value={r.description || ''}
                        onChange={(e) => updateRate(r.id, { description: e.target.value })}
                        placeholder="Short summary"
                        className="w-full px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                      />

                      <div>
                        <label className="block text-[11px] text-[#A1A1AA] mb-1">
                          Features (one per line)
                        </label>
                        <textarea
                          rows={3}
                          value={(r.features || []).join('\n')}
                          onChange={(e) =>
                            updateRate(r.id, {
                              features: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                        />
                      </div>

                      <label className="inline-flex items-center gap-2 text-xs text-[#F5C35E] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(r.popular)}
                          onChange={() => togglePopular(r.id)}
                          className="accent-[#E5A93C]"
                        />
                        Highlight as &ldquo;Most Popular&rdquo;
                      </label>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB: PROFILE & LOGO */}
              {activeTab === 'profile' && (
                <div className="space-y-5">
                  {/* Logo Upload Card */}
                  <div className="p-4 rounded-2xl bg-[#14141a] border border-white/[0.08] flex flex-col sm:flex-row items-center gap-4">
                    <BrandLogo
                      logoUrl={draft.profile.logoUrl}
                      brandName={draft.profile.brandName}
                      size="lg"
                      glow
                    />
                    <div className="flex-1 w-full space-y-2.5">
                      <label className="block text-xs font-semibold text-[#F5C35E] uppercase tracking-wider">
                        Instagram Page Logo
                      </label>
                      <input
                        type="url"
                        value={draft.profile.logoUrl}
                        onChange={(e) => updateProfile({ logoUrl: e.target.value })}
                        placeholder="Paste logo URL (leave blank for MM gold monogram)"
                        className="w-full px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                      />
                      <div className="flex flex-wrap gap-2">
                        <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E5A93C]/15 hover:bg-[#E5A93C]/25 border border-[#E5A93C]/40 text-[#F5C35E] text-xs font-bold cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          Upload Logo Image
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleLogoUpload(e.target.files?.[0])}
                          />
                        </label>
                        {draft.profile.logoUrl && (
                          <button
                            type="button"
                            onClick={() => updateProfile({ logoUrl: '' })}
                            className="px-3 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs text-[#A1A1AA] cursor-pointer"
                          >
                            Use MM Monogram
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Core Brand Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-1">
                        Brand Name
                      </label>
                      <input
                        type="text"
                        value={draft.profile.brandName}
                        onChange={(e) => updateProfile({ brandName: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-sm focus:outline-none focus:border-[#E5A93C]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-1">
                        Instagram Handle
                      </label>
                      <input
                        type="text"
                        value={draft.profile.instagramHandle}
                        onChange={(e) => updateProfile({ instagramHandle: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-sm focus:outline-none focus:border-[#E5A93C]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        value={draft.profile.email}
                        onChange={(e) => updateProfile({ email: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-sm focus:outline-none focus:border-[#E5A93C]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-1">
                        WhatsApp Number (digits only)
                      </label>
                      <input
                        type="text"
                        value={draft.profile.whatsapp}
                        onChange={(e) => updateProfile({ whatsapp: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-sm focus:outline-none focus:border-[#E5A93C]"
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="space-y-2.5">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#F5C35E]">
                      Hero Stats Bar
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {draft.profile.stats.map((stat, idx) => (
                        <div
                          key={stat.id || idx}
                          className="p-3 rounded-xl bg-[#14141a] border border-white/[0.08] space-y-2"
                        >
                          <input
                            type="text"
                            value={stat.value}
                            onChange={(e) => updateStat(idx, { value: e.target.value })}
                            placeholder="Value (e.g. 12.3K+)"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[#09090d] border border-white/[0.1] text-white text-sm font-bold focus:outline-none focus:border-[#E5A93C]"
                          />
                          <input
                            type="text"
                            value={stat.label}
                            onChange={(e) => updateStat(idx, { label: e.target.value })}
                            placeholder="Label"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[#09090d] border border-white/[0.1] text-[#A1A1AA] text-xs focus:outline-none focus:border-[#E5A93C]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="px-4 sm:px-6 py-3.5 border-t border-white/[0.08] bg-[#111115] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={busy}
                onClick={async () => {
                  setBusy(true)
                  const reset = await onResetData(verifiedPasscode)
                  setBusy(false)
                  setDraft(reset)
                  onNotify?.('Reset to default creator data.', 'info')
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-xs font-medium text-[#A1A1AA] hover:text-white cursor-pointer disabled:opacity-60"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Defaults
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={() => commit(draft, 'Saved live for all visitors!')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E5A93C] to-[#F5C35E] text-[#070709] text-sm font-bold tracking-wide hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer shadow-[0_0_24px_rgba(229,169,60,0.28)] disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                {busy ? 'Saving…' : 'Save Live'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
