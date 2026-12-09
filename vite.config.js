import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import svgLoader from 'vite-svg-loader'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /hotel-booking/
  base: '/hotel-booking/',
  plugins: [
    vue(),
    vueDevTools(),
    // Plain .svg imports stay URLs; use ?component to get an inline SVG component
    svgLoader({ defaultImport: 'url', svgo: false }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/style/typographyMixins.scss" as *; @use "@/style/colors.scss" as *;`,
      },
    },
  },
})
