import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANT: This tells the build to look for assets in this folder, not root
  base: '/rose_day_26/', 
})