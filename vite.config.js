
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0', 
    port: 5174,            // allow external devices (LAN & Ngrok)
    allowedHosts: ["f49082fa7d8a.ngrok-free.app",
    ".ngrok-free.app"]
    
    
  }
})
