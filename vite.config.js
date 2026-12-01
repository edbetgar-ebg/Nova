import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/Nova/',
  build: {
    // Esto desactiva la minificación agresiva que da el error
    cssMinify: false 
  }
})