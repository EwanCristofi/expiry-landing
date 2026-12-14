import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build as viteBuild } from 'vite'

const root = resolve(process.cwd())
const distDir = join(root, 'dist')
const ssrOutDir = join(root, 'dist-ssr')

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function applySeoTemplate(template, seo, appHtml) {
  let html = template

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(seo.title)}</title>`)

  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
  )

  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`,
  )

  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${escapeAttr(seo.ogType)}" />`,
  )

  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeAttr(seo.canonical)}" />`,
  )

  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
  )

  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
  )

  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
  )

  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
  )

  if (seo.headExtra) {
    html = html.replace('</head>', `    ${seo.headExtra}\n  </head>`)
  }

  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

  return html
}

function outputPathForRoute(routePath) {
  if (routePath === '/') {
    return join(distDir, 'index.html')
  }
  return join(distDir, routePath.replace(/^\//, ''), 'index.html')
}

async function main() {
  console.log('Building SSR bundle…')
  await viteBuild({
    configFile: join(root, 'vite.config.js'),
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: 'dist-ssr',
      emptyOutDir: true,
    },
    logLevel: 'warn',
  })

  const serverEntry = join(ssrOutDir, 'entry-server.js')
  const { render, getPublicRoutes, buildSitemapXml } = await import(pathToFileURL(serverEntry).href)

  const template = readFileSync(join(distDir, 'index.html'), 'utf-8')
  const routes = getPublicRoutes()

  console.log(`Prerendering ${routes.length} public routes…`)

  for (const route of routes) {
    const { html, seo } = render(route.path)
    const documentHtml = applySeoTemplate(template, seo, html)
    const outFile = outputPathForRoute(route.path)
    mkdirSync(dirname(outFile), { recursive: true })
    writeFileSync(outFile, documentHtml, 'utf-8')
    console.log(`  ✓ ${route.path} → ${outFile.replace(root + '/', '')}`)
  }

  const sitemap = buildSitemapXml()
  writeFileSync(join(distDir, 'sitemap.xml'), sitemap, 'utf-8')
  writeFileSync(join(root, 'public', 'sitemap.xml'), sitemap, 'utf-8')
  console.log('  ✓ sitemap.xml')

  rmSync(ssrOutDir, { recursive: true, force: true })
  console.log('Prerender complete.')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
