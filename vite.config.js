import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Chemins relatifs : le site fonctionne sous https://<user>.github.io/<depot>/
  base: './',
  plugins: [react(), tailwindcss()],
})
