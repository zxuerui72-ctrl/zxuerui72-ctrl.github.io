import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// User site: https://zxuerui72-ctrl.github.io/ (repo: zxuerui72-ctrl.github.io)
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
}))
