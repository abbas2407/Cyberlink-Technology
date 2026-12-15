import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Production is served from one domain: gateway at /, this app at /hardware/.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/hardware/' : '/',
  plugins: [react(), tailwindcss()],
  server: { host: '127.0.0.1', port: 5173 },
}))
