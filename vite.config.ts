import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
  },
  preview: {
    allowedHosts: process.env.REVOLTE_PREVIEW_DOMAIN
      ? [`4173-${process.env.REVOLTE_PREVIEW_DOMAIN}`]
      : [],
  },
})
