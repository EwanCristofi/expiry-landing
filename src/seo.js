import { blogPosts } from './blogPosts'

export const SITE = {
  name: 'Expiry.fr',
  // Prefer www: production currently 308-redirects apex → www.expiry.fr
  origin: 'https://www.expiry.fr',
  appUrl: 'https://app.expiry.fr',
  registerUrl: 'https://app.expiry.fr/register',
  loginUrl: 'https://app.expiry.fr/login',
  logoUrl: 'https://www.expiry.fr/EXPIRY%20LOGO%20final.png',
  locale: 'fr_FR',
  contactEmail: 'contact@expiry.fr',
  publisher: {
    name: 'ISyMAQ Software',
    address: '9 rue Jankowski 72000 LE MANS',
    siret: '50853132400012',
  },
}

const DEFAULT_OG_IMAGE = SITE.logoUrl

const HOME_TITLE = 'Gestion des péremptions en pharmacie | Expiry'
const HOME_DESCRIPTION =
  'Simplifiez la gestion des péremptions en pharmacie avec Expiry : scan des produits, suivi par zones et contrôle mensuel. Essai gratuit 7 jours.'

const staticPages = [
  {
    path: '/',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    ogType: 'website',
    changefreq: 'weekly',
    priority: '1.0',
    lastmod: '2026-12-07',
  },
  {
    path: '/blog',
    title: 'Blog Expiry.fr — Gestion des péremptions en pharmacie',
    description:
      'Conseils pratiques pour les pharmaciens d’officine : contrôle des péremptions, réduction des pertes et digitalisation du stock.',
    ogType: 'website',
    changefreq: 'weekly',
    priority: '0.8',
    lastmod: blogPosts[0]?.date ?? '2026-12-06',
  },
  {
    path: '/mentions-legales',
    title: 'Mentions légales — Expiry.fr',
    description:
      'Mentions légales du site Expiry.fr : éditeur ISyMAQ Software, hébergement et propriété intellectuelle.',
    ogType: 'website',
    changefreq: 'yearly',
    priority: '0.3',
    lastmod: '2026-11-09',
  },
  {
    path: '/politique-de-confidentialite',
    title: 'Politique de confidentialité — Expiry.fr',
    description:
      'Politique de confidentialité d’Expiry.fr : données collectées, finalités, droits RGPD et sécurité pour les officines.',
    ogType: 'website',
    changefreq: 'yearly',
    priority: '0.3',
    lastmod: '2026-11-09',
  },
  {
    path: '/conditions-d-utilisation',
    title: 'Conditions d’utilisation — Expiry.fr',
    description:
      'Conditions générales d’utilisation d’Expiry.fr : accès au service, essai gratuit, abonnement, obligations des pharmacies et responsabilités.',
    ogType: 'website',
    changefreq: 'yearly',
    priority: '0.3',
    lastmod: '2026-11-29',
  },
]

function absoluteUrl(pathname) {
  if (pathname === '/') return `${SITE.origin}/`
  return `${SITE.origin}${pathname}`
}

function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.origin,
    logo: SITE.logoUrl,
    email: SITE.contactEmail,
    legalName: SITE.publisher.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '9 rue Jankowski',
      addressLocality: 'Le Mans',
      postalCode: '72000',
      addressCountry: 'FR',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: SITE.contactEmail,
      availableLanguage: ['French'],
    },
  }
}

function softwareApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Expiry',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Pharmacy inventory and expiry date management',
    operatingSystem: 'Web',
    url: SITE.origin,
    description:
      'Logiciel de gestion des péremptions en pharmacie : scan des produits, suivi par zones de stockage, contrôle mensuel et travail en équipe.',
    featureList: [
      'Scan des produits (caméra ou douchette)',
      'Annulation du dernier scan',
      'Gestion des zones de stockage',
      'Import CSV des zones',
      'Contrôle des péremptions par mois et par zone',
      'Comptes collaborateurs avec rôles',
      'Export PDF des listes de contrôle',
      'Nettoyage automatique des scans obsolètes',
    ],
    offers: {
      '@type': 'Offer',
      url: SITE.registerUrl,
      priceCurrency: 'EUR',
      price: '14.90',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '14.90',
        priceCurrency: 'EUR',
        valueAddedTaxIncluded: false,
        billingDuration: 'P1M',
        unitText: 'MONTH',
      },
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.publisher.name,
      url: SITE.origin,
      legalName: SITE.publisher.name,
    },
  }
}

function blogPostingJsonLd(post) {
  const url = absoluteUrl(`/blog/${post.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.dateModified || post.date,
    mainEntityOfPage: url,
    author: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.origin,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: {
        '@type': 'ImageObject',
        url: SITE.logoUrl,
      },
    },
    image: [DEFAULT_OG_IMAGE],
    keywords: (post.keywords || []).join(', '),
  }
}

function jsonLdScriptTags(schemas) {
  return schemas
    .map(
      (schema) =>
        `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
    )
    .join('\n    ')
}

export function getPublicRoutes() {
  const articleRoutes = blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    title: post.seoTitle
      ? `${post.seoTitle} | Blog Expiry.fr`
      : `${post.title} | Blog Expiry.fr`,
    description: post.description,
    ogType: 'article',
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: post.dateModified || post.date,
    post,
  }))

  return [...staticPages, ...articleRoutes]
}

export function getPageSeo(pathname) {
  const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  const routes = getPublicRoutes()
  const match = routes.find((route) => route.path === normalized) || routes[0]
  const canonical = absoluteUrl(match.path === '/' ? '/' : match.path)
  const title = match.title
  const description = match.description
  const ogType = match.ogType || 'website'

  const schemas = []
  if (match.path === '/') {
    schemas.push(organizationJsonLd(), softwareApplicationJsonLd())
  } else if (match.post) {
    schemas.push(blogPostingJsonLd(match.post))
  } else if (match.path === '/blog') {
    schemas.push(organizationJsonLd())
  }

  return {
    path: match.path,
    title,
    description,
    canonical,
    ogType,
    ogImage: DEFAULT_OG_IMAGE,
    headExtra: jsonLdScriptTags(schemas),
    lastmod: match.lastmod,
    changefreq: match.changefreq,
    priority: match.priority,
  }
}

export function buildSitemapXml() {
  const urls = getPublicRoutes()
    .map((route) => {
      const loc = absoluteUrl(route.path === '/' ? '/' : route.path)
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}
