import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      '@':          path.resolve(__dirname, 'src'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@pages':      path.resolve(__dirname, 'src/pages'),
      '@layouts':    path.resolve(__dirname, 'src/layouts'),
      '@hooks':      path.resolve(__dirname, 'src/hooks'),
      '@services':   path.resolve(__dirname, 'src/services'),
      '@context':    path.resolve(__dirname, 'src/context'),
      '@constants':  path.resolve(__dirname, 'src/constants'),
      '@utils':      path.resolve(__dirname, 'src/utils'),
      '@assets':     path.resolve(__dirname, 'src/assets'),
      '@i18n':       path.resolve(__dirname, 'src/i18n'),
    },
  },

  server: {
    port: 5173,
    strictPort: false,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },

  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor:  ['react', 'react-dom'],
          router:  ['react-router-dom'],
          motion:  ['framer-motion'],
          i18n:    ['i18next', 'react-i18next'],
        },
      },
    },
  },
})
