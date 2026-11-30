/**
 * Centralized SEO helpers.
 *
 * Builds absolute URLs from NUXT_PUBLIC_SITE_URL (which already includes
 * the baseURL, e.g. `https://andreyvelsk.github.io/GAFT`) and applies
 * canonical, Open Graph, Twitter Card and JSON-LD meta via a single useHead.
 */

export interface PageSeoOptions {
  /** Unique page title (brand suffix is applied by titleTemplate) */
  title: string
  description: string
  /** Canonical path relative to site URL, e.g. `/` or `/project/my-slug` */
  path?: string
  /** Open Graph type, defaults to `website` */
  type?: 'website' | 'article'
  /** og:image / twitter:image — absolute URL or site-root path */
  image?: string
  /** Adds `robots: noindex, follow` (used on pagination pages N ≥ 2) */
  noindex?: boolean
  /** JSON-LD structured data (single object or array of objects) */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

const SITE_NAME = 'Games & Apps for AYN Thor'
const DEFAULT_OG_IMAGE = '/default_card.webp'

function normalizePath(path: string): string {
  if (path === '') return '/'
  return path.startsWith('/') ? path : `/${path}`
}

function isExternalUrl(url: string): boolean {
  return /^[a-z][a-z0-9+.-]*:/i.test(url)
}

interface UseSeoReturn {
  siteUrl: string
  absoluteUrl: (path: string) => string
  absoluteImageUrl: (image?: string) => string
  setPageSeo: (options: PageSeoOptions) => void
}

export const useSeo = (): UseSeoReturn => {
  const config = useRuntimeConfig()
  // siteUrl includes the baseURL, e.g. `https://andreyvelsk.github.io/GAFT`
  const rawSiteUrl = config.public.siteUrl
  const siteUrl = (typeof rawSiteUrl === 'string' ? rawSiteUrl : '').replace(/\/+$/, '')

  /** Absolute URL for a site path (canonical, og:url, sitemap, JSON-LD) */
  function absoluteUrl(path: string): string {
    return `${siteUrl}${normalizePath(path)}`
  }

  /** Absolute image URL: passes through external URLs, resolves site paths */
  function absoluteImageUrl(image?: string): string {
    if (image === undefined || image === '') return absoluteUrl(DEFAULT_OG_IMAGE)
    if (isExternalUrl(image)) return image
    return absoluteUrl(image)
  }

  function setPageSeo(options: PageSeoOptions): void {
    const {
      title,
      description,
      path,
      type = 'website',
      image,
      noindex = false,
      jsonLd
    } = options

    const canonical = path !== undefined ? absoluteUrl(path) : ''
    const ogImage = absoluteImageUrl(image)

    const meta: Record<string, string>[] = [
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:image', content: ogImage },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage }
    ]
    if (canonical !== '') meta.push({ property: 'og:url', content: canonical })
    if (noindex) meta.push({ name: 'robots', content: 'noindex, follow' })

    const jsonLdScripts = jsonLd
      ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).map(schema => ({
          type: 'application/ld+json' as const,
          innerHTML: JSON.stringify(schema)
        }))
      : undefined

    useHead({
      title,
      meta,
      link: canonical !== '' ? [{ rel: 'canonical', href: canonical }] : undefined,
      script: jsonLdScripts
    })
  }

  return { siteUrl, absoluteUrl, absoluteImageUrl, setPageSeo }
}
