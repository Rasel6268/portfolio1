import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (/[\\/]node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/.test(id)) {
              return 'vendor-react';
            }
            if (/[\\/]node_modules[\\/]framer-motion[\\/]/.test(id)) {
              return 'vendor-motion';
            }
            if (/[\\/]node_modules[\\/]react-icons[\\/]/.test(id)) {
              return 'vendor-icons';
            }
            if (/[\\/]node_modules[\\/](@lottiefiles|@dotlottie)[\\/]/.test(id)) {
              return 'vendor-lottie';
            }
            if (/[\\/]node_modules[\\/](react-toastify|react-tooltip|react-fast-marquee|react-typewriter-effect)[\\/]/.test(id)) {
              return 'vendor-ui';
            }
          }
        },
      },
    },
  },
})
