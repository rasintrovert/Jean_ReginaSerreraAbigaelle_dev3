import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuration Vite pour React
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true, // Permet l'accès depuis d'autres appareils sur le réseau
    open: true  // Ouvre automatiquement le navigateur
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
