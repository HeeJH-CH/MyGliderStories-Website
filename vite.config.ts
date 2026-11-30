import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  /* Relative asset paths so the build also works from a GitHub Pages
     project subpath (e.g. /MyGliderStories-Website/). */
  base: './',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
})
