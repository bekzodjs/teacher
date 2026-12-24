import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: {
    // Ishlab chiqish paytida /api so‘rovlari va yuklangan fayllar NestJS serveriga uzatiladi.
    proxy: { '/api': 'http://localhost:3000', '/uploads': 'http://localhost:3000' },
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
