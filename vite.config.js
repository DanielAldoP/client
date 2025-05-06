import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: './', // <-- Tambahkan ini
  build: {
    outDir: '../electron-app/client/dist', // menyesuaikan output dist ke electron
    emptyOutDir: true
  }
})
