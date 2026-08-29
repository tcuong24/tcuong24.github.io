import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Dùng '/' vì có custom domain (tcuong24.me)
  // Nếu không có custom domain, đổi thành '/my-portfolio/'
  base: '/',
})

