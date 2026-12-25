import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwind from '@astrojs/tailwind'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://baligo.tours',
  output: 'static',
  integrations: [
    react(),
    tailwind(),
    sitemap({
      // The sitemap must contain only indexable public URLs (BGO-S5-CONTENT-SEO-03):
      // - /404 is a utility error page (served with 404 status by Cloudflare Pages)
      // - /faq, /privacy, /terms are placeholder shells pending PO content (M4/M5/M6)
      //   and carry <meta name="robots" content="noindex"> until approved.
      // scripts/audit-seo.mjs verifies sitemap <-> noindex consistency on every build.
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '')
        return !['/404', '/faq', '/privacy', '/terms'].includes(path)
      },
    }),
  ],
  build: {
    // CSP: style-src 'self' — never inline stylesheets as <style> blocks
    inlineStylesheets: 'never',
  },
})
