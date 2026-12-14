import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import App from './App.jsx'
import MentionsLegales from './MentionsLegales.jsx'
import PolitiqueConfidentialite from './PolitiqueConfidentialite.jsx'
import ConditionsUtilisation from './ConditionsUtilisation.jsx'
import Blog from './Blog.jsx'
import BlogArticle from './BlogArticle.jsx'
import { getPageSeo } from './seo'

function SeoUpdater() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seo = getPageSeo(pathname)
    document.title = seo.title

    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute('content', seo.description)
    }

    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      canonical.setAttribute('href', seo.canonical)
    }

    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) {
      ogTitle.setAttribute('content', seo.title)
    }

    const ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) {
      ogDescription.setAttribute('content', seo.description)
    }

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) {
      ogUrl.setAttribute('content', seo.canonical)
    }

    const ogType = document.querySelector('meta[property="og:type"]')
    if (ogType) {
      ogType.setAttribute('content', seo.ogType)
    }

    const twitterTitle = document.querySelector('meta[name="twitter:title"]')
    if (twitterTitle) {
      twitterTitle.setAttribute('content', seo.title)
    }

    const twitterDescription = document.querySelector('meta[name="twitter:description"]')
    if (twitterDescription) {
      twitterDescription.setAttribute('content', seo.description)
    }
  }, [pathname])

  return null
}

export default function AppRoutes() {
  return (
    <>
      <SeoUpdater />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogArticle />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/politique-de-confidentialite" element={<PolitiqueConfidentialite />} />
        <Route path="/conditions-d-utilisation" element={<ConditionsUtilisation />} />
      </Routes>
    </>
  )
}
