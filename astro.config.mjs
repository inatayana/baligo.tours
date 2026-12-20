import { defineConfig } from 'astro'
import react from '@astrojs/react'
import tailwind from '@astrojs/tailwind'
import sitemap from '@astrojs/sitemap'
import adapterStatic from '@astrojs/adapter-static'

export default defineConfig({
  site: 'https://baligo.tours',
  integrations: [react(), tailwind(), sitemap()],
  adapter: adapterStatic()
})
