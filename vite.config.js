import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Rutas relativas: el sitio funciona igual en la raíz de un dominio o en
  // un subdirectorio (p. ej. usuario.github.io/condor-analytics/).
  base: './',
})
