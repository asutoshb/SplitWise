import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration
// This configures how our frontend development server works
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,  // Frontend will run on http://localhost:5173
    proxy: {
      // Forward all /api requests to the backend
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
})
