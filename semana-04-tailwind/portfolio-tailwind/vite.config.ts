import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const pagesBase = '/capacitacao-asimov-corsini/semana-04-tailwind/portfolio-tailwind/'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? pagesBase : '/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: ['index.html', 'design-system.html'],
    },
  },
}))
