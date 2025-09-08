import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import svgr from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr({
    svgrOptions: {
      ref: true,
      svgProps: {
        role: 'img',
      },
    },
  })],
  server: {
    proxy: {
      '/api': {
        target: 'https://api.nytimes.com',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, '')
      }
    }
  },
  resolve: {
    alias: [{ find: "@", replacement: path.resolve(__dirname, 'src') }]
  },
})
