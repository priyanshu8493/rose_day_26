import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Add this section:
  server: {
    allowedHosts: ['server.uemkiic.me'], // Allow your specific domain
    host: true, // Ensures it listens on all network interfaces
  },
  // CRITICAL: Since you are hosting at .../rose_day_26, you MUST set the base path
  // otherwise your screen will be white because it can't find the JS/CSS files.
  base: '/rose_day_26/', 
})