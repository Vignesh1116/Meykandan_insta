import { DEFAULT_DATA, STORAGE_KEY } from '../data/defaultData'
import { supabase } from '../lib/supabase'

function mergeWithDefaults(parsed) {
  if (!parsed || typeof parsed !== 'object') return DEFAULT_DATA
  return {
    profile: {
      ...DEFAULT_DATA.profile,
      ...(parsed.profile || {}),
      stats:
        Array.isArray(parsed.profile?.stats) && parsed.profile.stats.length > 0
          ? parsed.profile.stats
          : DEFAULT_DATA.profile.stats,
    },
    videos: Array.isArray(parsed.videos) ? parsed.videos : DEFAULT_DATA.videos,
    rates: Array.isArray(parsed.rates) ? parsed.rates : DEFAULT_DATA.rates,
  }
}

/**
 * Loads cached portfolio data from localStorage for instant first paint.
 */
export function loadPortfolioData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_DATA
    return mergeWithDefaults(JSON.parse(raw))
  } catch (err) {
    console.warn('Failed to parse saved portfolio data; using defaults.', err)
    return DEFAULT_DATA
  }
}

export function savePortfolioData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return true
  } catch (err) {
    console.error('Failed to save portfolio data to localStorage:', err)
    return false
  }
}

export function resetPortfolioData() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
  return DEFAULT_DATA
}

/**
 * Fetches live portfolio data from Supabase so every visitor sees updates globally.
 */
export async function fetchPortfolioDataFromCloud() {
  if (!supabase) return null
  try {
    const { data, error } = await supabase
      .from('portfolio_settings')
      .select('profile, videos, rates, updated_at')
      .eq('id', 'main')
      .maybeSingle()

    if (error || !data) {
      if (error) console.warn('Supabase load error:', error.message)
      return null
    }

    const merged = mergeWithDefaults({
      profile: data.profile,
      videos: data.videos,
      rates: data.rates,
    })
    savePortfolioData(merged)
    return merged
  } catch (err) {
    console.warn('Failed to reach Supabase:', err)
    return null
  }
}

/**
 * Verifies the Admin Dashboard passcode server-side via Supabase RPC.
 */
export async function verifyAdminPasscodeCloud(passcode) {
  if (!supabase) return { ok: false, offline: true }
  try {
    const { data, error } = await supabase.rpc('verify_admin_passcode', {
      p_passcode: passcode,
    })
    if (error) {
      console.warn('Passcode verify error:', error.message)
      return { ok: false, offline: true }
    }
    return { ok: Boolean(data), offline: false }
  } catch {
    return { ok: false, offline: true }
  }
}

/**
 * Saves portfolio data globally to Supabase via passcode-protected RPC.
 */
export async function savePortfolioDataToCloud(nextData, passcode) {
  savePortfolioData(nextData)
  if (!supabase) return { ok: false, reason: 'offline' }
  try {
    const { data, error } = await supabase.rpc('save_portfolio_data', {
      p_passcode: passcode,
      p_profile: nextData.profile,
      p_videos: nextData.videos,
      p_rates: nextData.rates,
    })
    if (error) {
      console.error('Supabase save error:', error.message)
      return { ok: false, reason: error.message }
    }
    if (!data) {
      return { ok: false, reason: 'invalid_passcode' }
    }
    return { ok: true }
  } catch (err) {
    console.error('Supabase save failed:', err)
    return { ok: false, reason: 'network' }
  }
}

export function formatINR(amount) {
  const num = Number(amount) || 0
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num)
}

export function parseViewsCount(viewsStr) {
  if (!viewsStr) return 0
  const cleaned = String(viewsStr).toUpperCase().replace(/,/g, '').trim()
  const match = cleaned.match(/^([\d.]+)\s*([KMB]?)/)
  if (!match) return 0
  const num = parseFloat(match[1]) || 0
  const mult = match[2] === 'B' ? 1e9 : match[2] === 'M' ? 1e6 : match[2] === 'K' ? 1e3 : 1
  return num * mult
}

export function buildEmailBookingUrl(profile, subject, body) {
  const email = profile.email || 'ssksanthoshkumar1433@gmail.com'
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function buildWhatsAppUrl(profile, message) {
  const digits = String(profile.whatsapp || '9585957507').replace(/\D/g, '')
  const cc = String(profile.countryCode || '91').replace(/\D/g, '')
  const fullNumber = digits.startsWith(cc) ? digits : `${cc}${digits}`
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`
}

export function formatDisplayPhone(profile) {
  const digits = String(profile.whatsapp || '9585957507').replace(/\D/g, '')
  const cc = String(profile.countryCode || '91').replace(/\D/g, '')
  const local = digits.startsWith(cc) ? digits.slice(cc.length) : digits
  return `+${cc} ${local}`
}

/**
 * Converts an uploaded image file to a compressed Data URL.
 */
export function readImageAsDataUrl(file, maxSize = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read file'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => resolve(String(reader.result))
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}
