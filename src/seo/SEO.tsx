import { useEffect } from 'react'

interface SEOProps {
  title: string
  description: string
  canonical?: string
  ogType?: string
  ogImage?: string
  keywords?: string
  noindex?: boolean
  jsonLd?: Record<string, unknown>
}

const BASE_URL = 'https://noyris.app'
const DEFAULT_KEYWORDS = 'prop firm challenge tracker, FTMO challenge tracker, trading journal, edge discovery, trade tracker, prop firm compliance, desktop trading app, trading software, statistical edge, funded trader tools'

export default function SEO({
  title,
  description,
  canonical,
  ogType = 'website',
  ogImage = '/og-image.png',
  keywords,
  noindex = false,
  jsonLd,
}: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} — NOYRIS`
    document.title = fullTitle

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? 'property' : 'name'
      let el = document.querySelector(`meta[${attr}="${name}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, name)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    const removeMeta = (name: string, property = false) => {
      const attr = property ? 'property' : 'name'
      const el = document.querySelector(`meta[${attr}="${name}"]`)
      if (el) el.remove()
    }

    // Standard meta
    setMeta('description', description)
    setMeta('keywords', keywords || DEFAULT_KEYWORDS)

    // Robots
    if (noindex) {
      setMeta('robots', 'noindex, nofollow')
    } else {
      setMeta('robots', 'index, follow')
    }

    // Open Graph
    setMeta('og:title', fullTitle, true)
    setMeta('og:description', description, true)
    setMeta('og:type', ogType, true)
    setMeta('og:url', canonical || BASE_URL, true)
    setMeta('og:image', `${BASE_URL}${ogImage}`, true)
    setMeta('og:image:width', '1200', true)
    setMeta('og:image:height', '630', true)
    setMeta('og:locale', 'en_US', true)
    setMeta('og:site_name', 'NOYRIS', true)

    // Twitter
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:description', description)
    setMeta('twitter:image', `${BASE_URL}${ogImage}`)

    // Canonical
    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        document.head.appendChild(link)
      }
      link.setAttribute('href', canonical)
    }

    // JSON-LD
    const existingScript = document.querySelector('#seo-jsonld')
    if (existingScript) existingScript.remove()

    if (jsonLd) {
      const script = document.createElement('script')
      script.id = 'seo-jsonld'
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        ...jsonLd,
      })
      document.head.appendChild(script)
    }

    return () => {
      // Cleanup noindex on unmount so other pages don't inherit it
      removeMeta('noindex')
    }
  }, [title, description, canonical, ogType, ogImage, keywords, noindex, jsonLd])

  return null
}
