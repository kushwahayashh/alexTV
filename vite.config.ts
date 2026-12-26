import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  envPrefix: ['VITE_', 'TMDB_', 'LIBRARY_', 'STREAM_', 'ALEXSTREAM_'],
  server: {
    host: true,
  },
})
