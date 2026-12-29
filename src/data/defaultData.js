/**
 * Default creator data for MEYKANDAN MYSTERIES.
 * Everything here is editable in real time via the built-in Admin Dashboard
 * (persisted automatically to localStorage).
 *
 * SECURITY NOTE:
 * Change the default Admin passcode below to your own private code before deploying.
 */
export const ADMIN_PASSCODE = 'meykandan2026'

export const STORAGE_KEY = 'meykandan_mysteries_portfolio_v5'

export const DEFAULT_PROFILE = {
  brandName: 'MEYKANDAN MYSTERIES',
  taglinePill: 'Tamil Creator • Serialized AI Thriller & Folklore',
  headline: 'STORIES THAT GRIP.',
  subheadline:
    "Crafting high-retention, cinema-grade 9:16 Tamil thrillers, rural folklore, and grounded survival dramas — featuring the Sabarimala pilgrimage series 'Irumudi: Sathiya Sodhanai'.",
  logoUrl: '/logo.jpg',
  email: 'ssksanthoshkumar1433@gmail.com',
  whatsapp: '9585957507',
  countryCode: '91',
  instagramHandle: '@meykandan_mysteries_ai',
  instagramUrl: 'https://www.instagram.com/meykandan_mysteries_ai?dmpr=NTRiM3ZsMG5jdTZ2',
  youtubeUrl: 'https://www.youtube.com/@meykandanmysteries/shorts',
  facebookUrl: 'https://www.facebook.com/share/1D32hHj8qM/',
  stats: [
    { id: 'followers', value: '12.6K+', label: 'Community Followers' },
    { id: 'views', value: '200K+', label: 'Peak Episode Views' },
    { id: 'platforms', value: '3 Platforms', label: 'Reels • Shorts • Facebook' },
  ],
}

/**
 * Top-performing Reels ordered by highest views first.
 * Replace reelUrl / shortsUrl / thumbnailUrl anytime in code or in the Admin Dashboard.
 */
export const DEFAULT_VIDEOS = [
  {
    id: 'irumudi-1',
    title: 'Irumudi: Sathiya Sodhanai — Part 1: The Forbidden Oath',
    views: '204K',
    category: 'Irumudi Series',
    seriesLabel: 'IRUMUDI • PART 01',
    thumbnailUrl: '/thumbnails/irumudi-1.jpg',
    reelUrl: 'https://www.instagram.com/meykandan_mysteries_ai?dmpr=NTRiM3ZsMG5jdTZ2',
    shortsUrl: 'https://www.youtube.com/@meykandanmysteries/shorts',
    accent: 'from-[#2A1C0A] via-[#111115] to-[#070709]',
  },
  {
    id: 'irumudi-6',
    title: 'Irumudi: Sathiya Sodhanai — Part 6: The Final Trial at Sannidhanam',
    views: '186K',
    category: 'Irumudi Series',
    seriesLabel: 'IRUMUDI • PART 06',
    thumbnailUrl: '/thumbnails/irumudi-6.jpg',
    reelUrl: 'https://www.instagram.com/meykandan_mysteries_ai?dmpr=NTRiM3ZsMG5jdTZ2',
    shortsUrl: 'https://www.youtube.com/@meykandanmysteries/shorts',
    accent: 'from-[#312108] via-[#131115] to-[#070709]',
  },
  {
    id: 'irumudi-2',
    title: 'Irumudi: Sathiya Sodhanai — Part 2: Footsteps in Erumeli',
    views: '168K',
    category: 'Irumudi Series',
    seriesLabel: 'IRUMUDI • PART 02',
    thumbnailUrl: '/thumbnails/irumudi-2.jpg',
    reelUrl: 'https://www.instagram.com/meykandan_mysteries_ai?dmpr=NTRiM3ZsMG5jdTZ2',
    shortsUrl: 'https://www.youtube.com/@meykandanmysteries/shorts',
    accent: 'from-[#1F170B] via-[#121015] to-[#070709]',
  },
]

export const DEFAULT_RATES = [
  {
    id: 'story-promo',
    name: 'Story Promotion',
    price: 1500,
    period: 'Per Story',
    description: 'High-intent 24-hour spotlight ideal for product drops, offers, and quick awareness.',
    features: [
      '24-hour Instagram Story placement',
      'Clickable link sticker to your site/app',
      'Clear voiceover/text brand mention & CTA',
      'Screenshot insights report post-campaign',
    ],
    popular: false,
  },
  {
    id: 'dedicated-reel',
    name: 'Dedicated Reel Integration',
    price: 4500,
    period: 'Per Reel',
    description: 'Our signature high-retention format seamlessly woven into the suspense narrative.',
    features: [
      'Native 30–60s cinema-grade 9:16 Reel',
      'Story-integrated script with high watch time',
      'Pinned comment link & caption brand tag',
      'Cross-posted to YouTube Shorts & Facebook Reels',
    ],
    popular: true,
  },
  {
    id: 'series-sponsorship',
    name: 'Series Sponsorship',
    price: 12000,
    period: '3 Parts',
    description: 'Deep brand recall across an entire serialized thriller arc with loyal returning viewers.',
    features: [
      'Branding across 3 consecutive episodes',
      'Opening & closing sponsor slate in 9:16',
      'Pinned links & story countdown promos',
      'Priority creative consultation & script sync',
    ],
    popular: false,
  },
]

export const DEFAULT_DATA = {
  profile: DEFAULT_PROFILE,
  videos: DEFAULT_VIDEOS,
  rates: DEFAULT_RATES,
}
