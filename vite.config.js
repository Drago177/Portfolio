import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Cambiá a '/' si el repositorio se llama <usuario>.github.io
  base: '/Portfolio/',
})
