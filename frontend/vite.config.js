import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // keep dev on 5173 since thats whats in the backend CORS_ORIGIN
  server: {
    port: 5173,
    strictPort: true,
  },
})
