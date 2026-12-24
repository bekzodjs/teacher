import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/** dev.mjs tanlagan port. */
const api = `http://localhost:${process.env.PORT ?? 3000}`

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: {
    // Boshqa portga jimgina o‘tib ketmaydi: sayt doim http://localhost:5173 da.
    port: 5173,
    strictPort: true,
    // Ishlab chiqish paytida /api so‘rovlari va yuklangan fayllar NestJS serveriga uzatiladi.
    proxy: { '/api': api, '/uploads': api },
  },
  // Logolar HTML ichiga yozilmaydi: alohida fayl bo‘lsa, brauzer ularni bir marta yuklaydi.
  build: { assetsInlineLimit: 0 },
  // Serverda ishlaydigan qism (src/entry-server.tsx) React bilan birga bitta faylga yig‘iladi.
  ...(isSsrBuild && {
    ssr: { noExternal: true as const },
    define: { 'process.env.NODE_ENV': '"production"' },
    build: { copyPublicDir: false, assetsInlineLimit: 0 },
  }),
}))
