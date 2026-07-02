/** @type {import('tailwindcss').Config} */
export default {
  // Archivos que Tailwind escanea para generar solo las clases usadas (tree-shaking de CSS).
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // ── Paleta de identidad Condor Analytics ──
      colors: {
        condor: {
          red: '#C8102E', // Rojo identidad
          black: '#000000', // Fondo base
          navy: '#0A0E27', // Negro profundo con tinte azul (fin del gradiente)
          strategy: '#0F2E5C', // Azul estrategia
          resource: '#1B4D3E', // Verde recursos
          gold: '#D4A574', // Oro decisión
          cyan: '#00D9FF', // Cian tech
          text: '#f0f0f0', // Texto principal
        },
      },
      // ── Tipografías ──
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'], // Títulos grandes
        mono: ['"Share Tech Mono"', 'monospace'], // Texto técnico / etiquetas
        body: ['"Barlow Condensed"', 'sans-serif'], // Cuerpo
      },
      // ── Animaciones reutilizables ──
      keyframes: {
        scan: {
          '0%': { top: '0%' },
          '100%': { top: '100%' },
        },
      },
      animation: {
        scan: 'scan 5s linear infinite',
      },
    },
  },
  plugins: [],
}
