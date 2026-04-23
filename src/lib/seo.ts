/**
 * Central SEO configuration.
 * Every page pulls its canonical URL, social handles and default share copy from here
 * so there is exactly one place to change when the domain or positioning changes.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://javeria-batool.vercel.app'
).replace(/\/+$/, '')

export const SITE_NAME = 'Javeria Batool'
export const SITE_TITLE = 'Javeria Batool — AI Automation & Backend Engineer'
export const SITE_ROLE = 'AI Automation & Backend Engineer'

export const SITE_DESCRIPTION =
  'Javeria Batool is an AI Automation and Backend Engineer in Lahore, Pakistan, building LLM agents, browser and desktop computer-use automation, and resilient FastAPI/Temporal workflows for healthcare. Explore her projects, experience and education.'

export const SITE_SHORT_DESCRIPTION =
  'AI automation and backend engineer building LLM agents and resilient workflow systems for healthcare.'

export const SITE_KEYWORDS = [
  'Javeria Batool',
  'Javeria Batool portfolio',
  'AI engineer',
  'AI automation engineer',
  'backend engineer',
  'LLM agents',
  'agentic AI',
  'computer use agents',
  'FastAPI developer',
  'Python developer',
  'Temporal workflows',
  'GCU Lahore',
  'Pakistan developer',
  'Lahore developer',
]

export const AUTHOR_EMAIL = 'javeriabatool77@gmail.com'
export const SITE_LOCATION = 'Lahore, Pakistan'

export const LINKEDIN_URL = 'https://www.linkedin.com/in/javeria-batool-80864728b'

/** Profiles used for `sameAs` in JSON-LD — helps search engines build an entity graph. */
export const SOCIAL_PROFILES = [
  'https://github.com/Javeria-Batool-77',
  LINKEDIN_URL,
]

export const TWITTER_CARD_DEFAULT = 'summary_large_image' as const

/** Locale advertised to Open Graph consumers. */
export const OG_LOCALE = 'en_US'

/** Resolve any app path to a fully-qualified canonical URL. */
export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/**
 * Canonical slug for a project title.
 *
 * NOTE: this must stay identical to the slug used by `next-sitemap.config.js`,
 * otherwise the sitemap advertises URLs that 404.
 */
export function projectSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // drop punctuation such as parentheses
    .trim()
    .replace(/\s+/g, '-') // spaces -> hyphens
    .replace(/-+/g, '-') // collapse repeats
}
