import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://192.168.86.2:1984', // YOUR PI'S IP ADDRESS
        changeOrigin: true,
      },
    },
  },
  plugins: [react()],
})
