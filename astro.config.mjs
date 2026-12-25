import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwind from '@astrojs/tailwind'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://baligo.tours',
  output: 'static',
  integrations: [react(), tailwind(), sitemap()],
  build: {
    // CSP: style-src 'self' — never inline stylesheets as <style> blocks
    inlineStylesheets: 'never'
  }
})
