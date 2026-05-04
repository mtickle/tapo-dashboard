import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://192.168.1.231:1984', // YOUR PI'S IP ADDRESS
        changeOrigin: true,
      },
    },
  },
  plugins: [react()],
})
