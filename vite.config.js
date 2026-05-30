import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Project site: https://zxuerui72-ctrl.github.io/zxuerui72-ctrl.gihub.io/
const repoBase = '/zxuerui72-ctrl.gihub.io/'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'serve' ? '/' : repoBase,
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
}))
