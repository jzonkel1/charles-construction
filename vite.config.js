import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Served from https://jzonkel1.github.io/charles-construction/
  base: '/charles-construction/',
  plugins: [react()],
  build: {
    assetsInlineLimit: 0,
  },
})
