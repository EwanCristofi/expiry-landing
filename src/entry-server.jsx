import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import AppRoutes from './AppRoutes.jsx'
import { getPageSeo, getPublicRoutes, buildSitemapXml } from './seo.js'

export { getPageSeo, getPublicRoutes, buildSitemapXml }

export function render(url) {
  const pathname = url.startsWith('http') ? new URL(url).pathname : url
  const seo = getPageSeo(pathname)
  const html = renderToString(
    <StaticRouter location={pathname}>
      <AppRoutes />
    </StaticRouter>,
  )

  return { html, seo }
}
