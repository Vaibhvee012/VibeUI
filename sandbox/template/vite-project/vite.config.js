import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{
    proxy:{
      host:'0.0.0.0',
      port:5173,
      allowedHosts:true
    }
  }
})
