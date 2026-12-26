import { copyFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/** GitHub Pages serves 404.html for unknown paths. A copy of the app lets /blog and the other pages open directly. */
const pagesFallback = {
  name: 'pages-fallback',
  apply: 'build',
  closeBundle: () => copyFileSync('dist/index.html', 'dist/404.html'),
}

export default defineConfig({
  base: '/FitSync/',
  plugins: [tailwindcss(), react(), pagesFallback],
})
