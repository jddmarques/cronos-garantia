import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          // React em chunk separado — fica cacheado entre deploys
          'vendor-react': ['react', 'react-dom'],
          // html2canvas + jsPDF são pesados (~700KB) e mudam pouco
          // separar permite cache longo no browser
          'vendor-export': ['html2canvas', 'jspdf'],
        },
      },
    },
  },
})
